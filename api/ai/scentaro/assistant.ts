import {
  normalizeStringArray,
  parseJsonObject,
  sanitizeText,
  validateScentaroInput,
  type ScentaroAssistantResponse,
} from '../../../src/utils/ai.ts';
import {
  enforcePostAndRateLimit,
  GEMINI_MODEL,
  getGeminiClient,
  mapUpstreamError,
  parseRequestBody,
  type VercelReq,
  type VercelRes,
} from '../../_lib/gemini.ts';

const MODE_LABELS: Record<string, string> = {
  chat: 'AI Assistant & Chat',
  'smart-match': 'Smart Match',
  layering: 'Layering Studio',
  occasion: 'Occasion Planner',
  gift: 'Gift Finder',
};

export default async function handler(req: VercelReq, res: VercelRes) {
  if (!enforcePostAndRateLimit(req, res)) return;

  const validated = validateScentaroInput(parseRequestBody(req.body));
  if (!validated.ok) {
    res.status(400).json({ error: validated.error });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Live AI API is not configured yet. Add GEMINI_API_KEY in Vercel Environment Variables.',
    });
    return;
  }

  try {
    const modeLabel = MODE_LABELS[validated.mode] || 'AI Assistant & Chat';
    const interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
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

    res.status(200).json({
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
    const mapped = mapUpstreamError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}
