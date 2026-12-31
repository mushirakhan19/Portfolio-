import {
  clampScore,
  normalizeStringArray,
  parseJsonObject,
  sanitizeText,
  validateEvaluationInput,
  type InterviewerEvaluationResponse,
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

export default async function handler(req: VercelReq, res: VercelRes) {
  if (!enforcePostAndRateLimit(req, res)) return;

  const validated = validateEvaluationInput(parseRequestBody(req.body));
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
    const interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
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

    res.status(200).json({
      overallScore: clampScore(parsed?.overallScore),
      verdict,
      strengths,
      improvements,
      communicationSummary,
      recommendedNextStep,
    });
  } catch (error) {
    const mapped = mapUpstreamError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}
