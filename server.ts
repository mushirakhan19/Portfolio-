import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  clampScore,
  normalizeStringArray,
  parseJsonObject,
  sanitizeText,
  validateEvaluationInput,
  validateQuestionInput,
  validateScentaroInput,
  validateStudioInput,
  type InterviewerEvaluationResponse,
  type InterviewerQuestionResponse,
  type ScentaroAssistantResponse,
  type StudioPreviewResponse,
} from './src/utils/ai.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const MODEL = 'gemini-3.5-flash-lite';

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

// Lightweight in-memory rate limiter for AI endpoints (30 requests / minute per IP)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(req: Request, res: Response): boolean {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const entry = rateBuckets.get(key);

  if (!entry || now >= entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    res.status(429).json({
      error: 'Too many requests. Please wait a moment and try again.',
    });
    return false;
  }

  entry.count += 1;
  return true;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function mapGeminiError(error: unknown): { status: number; message: string } {
  const errObj = (error && typeof error === 'object' ? error : {}) as {
    status?: number;
    code?: number;
    message?: string;
  };
  const status = typeof errObj.status === 'number' ? errObj.status : typeof errObj.code === 'number' ? errObj.code : 500;
  const rawMessage = typeof errObj.message === 'string' ? errObj.message : '';
  console.error('[AI API error]', { status, message: rawMessage.slice(0, 180) });

  if (status === 401 || status === 403 || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'API key check failed. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'API quota reached for this moment. Please try again shortly.',
    };
  }
  return {
    status: 502,
    message: 'Unable to reach the live AI service right now. Please try again.',
  };
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post('/api/ai/interviewer/question', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, res)) return;

  const validated = validateQuestionInput(req.body);
  if (!validated.ok) {
    res.status(400).json({ error: validated.error });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Live AI API is not configured yet. Please configure GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: MODEL,
      system_instruction:
        'You are a structured, fair, candidate-friendly hiring interviewer inside a native job-finding app. Ask one crisp, realistic, role-relevant interview question suited to the candidate experience level. Keep the question under 40 words. Return strictly valid JSON matching the requested schema.',
      input: `Target role: ${validated.role}\nExperience level: ${validated.level}\nGenerate one realistic interview question, the competency it evaluates, and 3 concise evaluation hints (each under 10 words).`,
      generation_config: { thinking_level: 'minimal' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            question: { type: 'string', description: 'One concise interview question.' },
            competency: { type: 'string', description: 'Primary skill or trait being assessed.' },
            evaluationHints: {
              type: 'array',
              items: { type: 'string' },
              description: 'Three brief criteria reviewers look for in a strong answer.',
            },
          },
          required: ['question', 'competency', 'evaluationHints'],
        },
      },
    });

    const parsed = parseJsonObject<Partial<InterviewerQuestionResponse>>(interaction.output_text);
    const question = sanitizeText(parsed?.question, 500);
    const competency = sanitizeText(parsed?.competency, 100);
    const evaluationHints = normalizeStringArray(parsed?.evaluationHints, 4);

    if (!question || !competency) {
      res.status(502).json({ error: 'Received an incomplete response from the AI service. Please retry.' });
      return;
    }

    res.json({ question, competency, evaluationHints });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/ai/interviewer/evaluate', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, res)) return;

  const validated = validateEvaluationInput(req.body);
  if (!validated.ok) {
    res.status(400).json({ error: validated.error });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Live AI API is not configured yet. Please configure GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: MODEL,
      system_instruction:
        'You are a fair, constructive interview evaluator inside a subscription AI Interviewer module. Score the candidate answer objectively from 1 to 5 (integer). Provide specific, practical feedback grounded solely in the answer submitted. Avoid generic flattery. Clearly state areas to improve. Keep every item crisp and concise. Return strictly valid JSON matching the schema.',
      input: `Role: ${validated.role}\nExperience level: ${validated.level}\nQuestion: ${validated.question}\nCandidate answer: ${validated.answer}`,
      generation_config: { thinking_level: 'minimal' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            overallScore: { type: 'integer', description: 'Score from 1 (weak) to 5 (strong).' },
            verdict: { type: 'string', description: 'Short 2-4 word readiness label.' },
            strengths: {
              type: 'array',
              items: { type: 'string' },
              description: '2-3 specific strengths observed in the answer.',
            },
            improvements: {
              type: 'array',
              items: { type: 'string' },
              description: '2-3 specific improvements for a stronger answer.',
            },
            communicationSummary: {
              type: 'string',
              description: 'One concise sentence summarising clarity and structure.',
            },
            recommendedNextStep: {
              type: 'string',
              description: 'One short actionable next step for the candidate or human reviewer.',
            },
          },
          required: [
            'overallScore',
            'verdict',
            'strengths',
            'improvements',
            'communicationSummary',
            'recommendedNextStep',
          ],
        },
      },
    });

    const parsed = parseJsonObject<Partial<InterviewerEvaluationResponse>>(interaction.output_text);
    const verdict = sanitizeText(parsed?.verdict, 80);
    const communicationSummary = sanitizeText(parsed?.communicationSummary, 300);
    const recommendedNextStep = sanitizeText(parsed?.recommendedNextStep, 240);
    const strengths = normalizeStringArray(parsed?.strengths, 4);
    const improvements = normalizeStringArray(parsed?.improvements, 4);

    if (!verdict || !communicationSummary) {
      res.status(502).json({ error: 'Received an incomplete evaluation from the AI service. Please retry.' });
      return;
    }

    res.json({
      overallScore: clampScore(parsed?.overallScore),
      verdict,
      strengths,
      improvements,
      communicationSummary,
      recommendedNextStep,
    });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/ai/studio/preview', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, res)) return;

  const validated = validateStudioInput(req.body);
  if (!validated.ok) {
    res.status(400).json({ error: validated.error });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Live AI API is not configured yet. Please configure GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  try {
    const refinementClause = validated.refinement
      ? `\nRefinement instruction: ${validated.refinement}`
      : '';

    const interaction = await ai.interactions.create({
      model: MODEL,
      system_instruction:
        'You are a product personalisation studio assistant. Given a product idea, target audience, and brand tone, craft a crisp, realistic personalised concept preview card. Do not invent numeric metrics or fake user claims. Keep copy concise, clean, and modern. Return strictly valid JSON matching the schema.',
      input: `Product idea: ${validated.idea}\nTarget audience: ${validated.audience}\nTone / style: ${validated.tone}${refinementClause}`,
      generation_config: { thinking_level: 'minimal' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            headline: { type: 'string', description: 'Short punchy product headline (4-8 words).' },
            tagline: { type: 'string', description: 'One concise tagline (8-14 words).' },
            summary: { type: 'string', description: 'Brief 1-2 sentence personalised pitch.' },
            highlights: {
              type: 'array',
              items: { type: 'string' },
              description: 'Three concise personalised value points (under 10 words each).',
            },
            callToAction: { type: 'string', description: 'Short 2-4 word button label.' },
            personalisationRationale: {
              type: 'string',
              description: 'One sentence explaining how tone and audience shaped the output.',
            },
          },
          required: [
            'headline',
            'tagline',
            'summary',
            'highlights',
            'callToAction',
            'personalisationRationale',
          ],
        },
      },
    });

    const parsed = parseJsonObject<Partial<StudioPreviewResponse>>(interaction.output_text);
    const headline = sanitizeText(parsed?.headline, 120);
    const tagline = sanitizeText(parsed?.tagline, 180);
    const summary = sanitizeText(parsed?.summary, 420);
    const callToAction = sanitizeText(parsed?.callToAction, 50);
    const personalisationRationale = sanitizeText(parsed?.personalisationRationale, 260);
    const highlights = normalizeStringArray(parsed?.highlights, 4);

    if (!headline || !summary) {
      res.status(502).json({ error: 'Received an incomplete preview from the AI service. Please retry.' });
      return;
    }

    res.json({
      headline,
      tagline,
      summary,
      highlights,
      callToAction: callToAction || 'Explore Preview',
      personalisationRationale,
    });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

const SCENTARO_MODE_LABELS: Record<string, string> = {
  chat: 'AI Assistant & Chat',
  'smart-match': 'Smart Match',
  layering: 'Layering Studio',
  occasion: 'Occasion Planner',
  gift: 'Gift Finder',
};

app.post('/api/ai/scentaro/assistant', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, res)) return;

  const validated = validateScentaroInput(req.body);
  if (!validated.ok) {
    res.status(400).json({ error: validated.error });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Live AI API is not configured yet. Please configure GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  try {
    const modeLabel = SCENTARO_MODE_LABELS[validated.mode] || 'AI Assistant & Chat';
    const interaction = await ai.interactions.create({
      model: MODEL,
      system_instruction:
        'You are the Scentaro AI Fragrance Studio advisor. Help shoppers explore fragrance families, note pyramids (top, heart, base), occasions, layering pairings, and gifting ideas with calm, editorial clarity. STRICT RULE: Do NOT claim specific hour longevity, projection metrics, dermatological/medical properties, or guaranteed real-brand SKU pricing. Frame suggestions as curated scent profiles and note concepts. Return strictly valid JSON matching the schema.',
      input: `Mode: ${modeLabel}\nUser request: ${validated.query}\nRecommend one crisp fragrance profile concept matching this request.`,
      generation_config: { thinking_level: 'minimal' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Evocative short profile name (2-5 words).' },
            recommendation: { type: 'string', description: 'Clear 2-sentence recommendation directly answering the request.' },
            scentFamily: { type: 'string', description: 'Fragrance family label (e.g., Fresh Citrus Woody).' },
            topNotes: { type: 'array', items: { type: 'string' }, description: '2-3 crisp top notes.' },
            heartNotes: { type: 'array', items: { type: 'string' }, description: '2-3 crisp heart notes.' },
            baseNotes: { type: 'array', items: { type: 'string' }, description: '2-3 crisp base notes.' },
            whyItFits: { type: 'array', items: { type: 'string' }, description: '3 concise reasons this fits the request.' },
            tipLabel: { type: 'string', description: 'Short label such as Layering Tip, Wear Setting, or Gifting Note.' },
            tip: { type: 'string', description: 'One concise practical tip without longevity-hour or medical claims.' },
          },
          required: [
            'title',
            'recommendation',
            'scentFamily',
            'topNotes',
            'heartNotes',
            'baseNotes',
            'whyItFits',
            'tipLabel',
            'tip',
          ],
        },
      },
    });

    const parsed = parseJsonObject<
      Partial<ScentaroAssistantResponse> & {
        topNotes?: unknown;
        heartNotes?: unknown;
        baseNotes?: unknown;
      }
    >(interaction.output_text);

    const title = sanitizeText(parsed?.title, 80);
    const recommendation = sanitizeText(parsed?.recommendation, 420);
    const scentFamily = sanitizeText(parsed?.scentFamily, 80);
    const top = normalizeStringArray(parsed?.topNotes, 4);
    const heart = normalizeStringArray(parsed?.heartNotes, 4);
    const base = normalizeStringArray(parsed?.baseNotes, 4);
    const whyItFits = normalizeStringArray(parsed?.whyItFits, 4);
    const tipLabel = sanitizeText(parsed?.tipLabel, 40) || 'Fragrance Note';
    const tip = sanitizeText(parsed?.tip, 220);

    if (!title || !recommendation) {
      res.status(502).json({ error: 'Received an incomplete recommendation from the AI service. Please retry.' });
      return;
    }

    res.json({
      title,
      recommendation,
      scentFamily: scentFamily || 'Fresh Aromatic',
      notes: { top, heart, base },
      whyItFits,
      tipLabel,
      tip,
      disclaimer: 'Concept profile guidance only — no unsupported longevity or ingredient claims.',
    });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'Not found' });
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
