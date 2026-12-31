export interface InterviewerQuestionResponse {
  question: string;
  competency: string;
  evaluationHints: string[];
}

export interface InterviewerEvaluationResponse {
  overallScore: number;
  verdict: string;
  strengths: string[];
  improvements: string[];
  communicationSummary: string;
  recommendedNextStep: string;
}

export interface StudioPreviewResponse {
  headline: string;
  tagline: string;
  summary: string;
  highlights: string[];
  callToAction: string;
  personalisationRationale: string;
}

export type ScentaroMode = 'chat' | 'smart-match' | 'layering' | 'occasion' | 'gift';

export interface ScentaroAssistantResponse {
  title: string;
  recommendation: string;
  scentFamily: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  whyItFits: string[];
  tipLabel: string;
  tip: string;
  disclaimer: string;
}

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function clampScore(score: unknown): number {
  const num = typeof score === 'number' ? score : Number(score);
  if (!Number.isFinite(num)) return 1;
  return Math.min(5, Math.max(1, Math.round(num)));
}

export function parseJsonObject<T>(raw: string | undefined): T | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
  try {
    const parsed = JSON.parse(cleaned);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed as T;
  } catch {
    return null;
  }
}

export function validateQuestionInput(body: unknown): {
  ok: true;
  role: string;
  level: string;
} | { ok: false; error: string } {
  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const role = sanitizeText(obj.role, 80);
  const level = sanitizeText(obj.level, 40) || 'Fresher';
  if (role.length < 2) {
    return { ok: false, error: 'Please enter a target job role (at least 2 characters).' };
  }
  return { ok: true, role, level };
}

export function validateEvaluationInput(body: unknown): {
  ok: true;
  role: string;
  level: string;
  question: string;
  answer: string;
} | { ok: false; error: string } {
  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const role = sanitizeText(obj.role, 80);
  const level = sanitizeText(obj.level, 40) || 'Fresher';
  const question = sanitizeText(obj.question, 600);
  const answer = sanitizeText(obj.answer, 2000);

  if (role.length < 2 || question.length < 10) {
    return { ok: false, error: 'Generate an interview question first before evaluating.' };
  }
  if (answer.length < 15) {
    return { ok: false, error: 'Please write at least 15 characters for your answer.' };
  }
  return { ok: true, role, level, question, answer };
}

export function validateStudioInput(body: unknown): {
  ok: true;
  idea: string;
  audience: string;
  tone: string;
  refinement: string;
} | { ok: false; error: string } {
  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const idea = sanitizeText(obj.idea, 400);
  const audience = sanitizeText(obj.audience, 80) || 'Working Professionals';
  const tone = sanitizeText(obj.tone, 60) || 'Minimal Editorial';
  const refinement = sanitizeText(obj.refinement, 240);

  if (idea.length < 8) {
    return { ok: false, error: 'Please describe your product or concept in at least 8 characters.' };
  }
  return { ok: true, idea, audience, tone, refinement };
}

const VALID_SCENTARO_MODES = new Set<ScentaroMode>([
  'chat',
  'smart-match',
  'layering',
  'occasion',
  'gift',
]);

export function validateScentaroInput(body: unknown): {
  ok: true;
  query: string;
  mode: ScentaroMode;
} | { ok: false; error: string } {
  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const query = sanitizeText(obj.query, 400);
  const rawMode = sanitizeText(obj.mode, 30) as ScentaroMode;
  const mode: ScentaroMode = VALID_SCENTARO_MODES.has(rawMode) ? rawMode : 'chat';

  if (query.length < 3) {
    return { ok: false, error: 'Please enter a fragrance question or preference (at least 3 characters).' };
  }
  return { ok: true, query, mode };
}

export function normalizeStringArray(value: unknown, maxItems: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeText(item, 220))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}
