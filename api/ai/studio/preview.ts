import {
  normalizeStringArray,
  parseJsonObject,
  sanitizeText,
  validateStudioInput,
  type StudioPreviewResponse,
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

  const validated = validateStudioInput(parseRequestBody(req.body));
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
    const refinementClause = validated.refinement
      ? `\nRefinement instruction: ${validated.refinement}`
      : '';

    const interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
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

    res.status(200).json({
      headline,
      tagline,
      summary,
      highlights,
      callToAction: callToAction || 'Explore Preview',
      personalisationRationale,
    });
  } catch (error) {
    const mapped = mapUpstreamError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}
