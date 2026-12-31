import {
  normalizeStringArray,
  parseJsonObject,
  sanitizeText,
  validateQuestionInput,
  type InterviewerQuestionResponse,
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

  const validated = validateQuestionInput(parseRequestBody(req.body));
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

    res.status(200).json({ question, competency, evaluationHints });
  } catch (error) {
    const mapped = mapUpstreamError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}
