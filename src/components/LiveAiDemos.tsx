import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  InterviewerEvaluationResponse,
  InterviewerQuestionResponse,
  ScentaroAssistantResponse,
  ScentaroMode,
  StudioPreviewResponse,
} from '../utils/ai';

const REQUEST_TIMEOUT_MS = 25_000;

async function postAiJson<T>(
  url: string,
  body: Record<string, unknown>,
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const payload = (await response.json().catch(() => ({}))) as Partial<T> & {
      error?: string;
    };
    if (!response.ok) {
      return {
        ok: false,
        error: payload.error || 'Could not reach the live AI service right now. Please try again.',
      };
    }
    return { ok: true, data: payload as T };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        ok: false,
        error: 'The AI service took too long to respond. Please try again.',
      };
    }
    return {
      ok: false,
      error: 'Network error while connecting to the live AI API.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

const ROLE_PRESETS = [
  'Associate Product Manager',
  'Frontend Developer',
  'Operations Associate',
  'Sales Executive',
] as const;

const EXPERIENCE_LEVELS = ['Fresher', '1–3 years', '3–5 years'] as const;

const STUDIO_AUDIENCES = [
  'Gen Z Shoppers',
  'Working Professionals',
  'International Students',
  'Enterprise Buyers',
] as const;

const STUDIO_TONES = [
  'Minimal Editorial',
  'Warm Storytelling',
  'Modern Direct',
  'Crisp Product-Led',
] as const;

export function AiInterviewerDemo({ compact = false }: { compact?: boolean }) {
  const [role, setRole] = useState<string>('Associate Product Manager');
  const [level, setLevel] = useState<string>('1–3 years');
  const [questionData, setQuestionData] = useState<InterviewerQuestionResponse | null>(null);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState<InterviewerEvaluationResponse | null>(null);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingEval, setLoadingEval] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateQuestion = async () => {
    setError(null);
    setEvaluation(null);
    setAnswer('');
    setLoadingQuestion(true);
    try {
      const result = await postAiJson<InterviewerQuestionResponse>(
        '/api/ai/interviewer/question',
        { role: role.trim(), level },
      );
      if (!result.ok) {
        setError(result.error);
        return;
      }
      const payload = result.data;
      if (!payload.question || !payload.competency) {
        setError('Received an incomplete question from the live AI API.');
        return;
      }
      setQuestionData({
        question: payload.question,
        competency: payload.competency,
        evaluationHints: Array.isArray(payload.evaluationHints) ? payload.evaluationHints : [],
      });
    } finally {
      setLoadingQuestion(false);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!questionData) return;
    setError(null);
    setLoadingEval(true);
    try {
      const result = await postAiJson<InterviewerEvaluationResponse>(
        '/api/ai/interviewer/evaluate',
        {
          role: role.trim(),
          level,
          question: questionData.question,
          answer: answer.trim(),
        },
      );
      if (!result.ok) {
        setError(result.error);
        return;
      }
      const payload = result.data;
      if (typeof payload.overallScore !== 'number' || !payload.verdict) {
        setError('Received an incomplete evaluation from the live AI API.');
        return;
      }
      setEvaluation({
        overallScore: payload.overallScore,
        verdict: payload.verdict,
        strengths: Array.isArray(payload.strengths) ? payload.strengths : [],
        improvements: Array.isArray(payload.improvements) ? payload.improvements : [],
        communicationSummary: payload.communicationSummary || '',
        recommendedNextStep: payload.recommendedNextStep || '',
      });
    } finally {
      setLoadingEval(false);
    }
  };

  const handleReset = () => {
    setQuestionData(null);
    setAnswer('');
    setEvaluation(null);
    setError(null);
  };

  return (
    <div className={compact ? 'rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-7' : 'space-y-6'}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2563EB]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live AI Interviewer API Demo</span>
          </p>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Generate a real role-specific question, submit your answer, and receive structured evaluation feedback.
          </p>
        </div>
        {(questionData || evaluation) && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#CBD5E1] px-3 py-1.5 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#1F2937] hover:text-[#1F2937]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Step 1: Role & Level Selection */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="sm:col-span-7">
          <label
            htmlFor={`interviewer-role-${compact ? 'cs' : 'wf'}`}
            className="block text-[12px] font-medium text-[#334155]"
          >
            Target Job Role
          </label>
          <input
            id={`interviewer-role-${compact ? 'cs' : 'wf'}`}
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            maxLength={80}
            placeholder="e.g., Associate Product Manager"
            className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#1F2937] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {ROLE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRole(preset)}
                className={`rounded-md border px-2.5 py-1 text-[11.5px] transition-colors ${
                  role === preset
                    ? 'border-[#2563EB] bg-[#EFF6FF] font-medium text-[#2563EB]'
                    : 'border-[#E5E7EB] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-5">
          <label
            htmlFor={`interviewer-level-${compact ? 'cs' : 'wf'}`}
            className="block text-[12px] font-medium text-[#334155]"
          >
            Experience Level
          </label>
          <select
            id={`interviewer-level-${compact ? 'cs' : 'wf'}`}
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#1F2937] focus:border-[#2563EB] focus:outline-none"
          >
            {EXPERIENCE_LEVELS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleGenerateQuestion}
            disabled={loadingQuestion || role.trim().length < 2}
            className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#2563EB] px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingQuestion ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Generating Question...</span>
              </>
            ) : (
              <span>{questionData ? 'Generate New Question' : 'Generate Question'}</span>
            )}
          </button>
        </div>
      </div>

      {/* Inline Error Banner */}
      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Step 2: Generated Question + Candidate Answer Input */}
      {questionData && (
        <div className="mt-5 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="font-medium text-[#2563EB]">
              Evaluating: {questionData.competency}
            </span>
            <span className="text-[#64748B]">Live API Output</span>
          </div>

          <p className="mt-2.5 font-display text-[20px] font-normal leading-[1.32] text-[#1F2937]">
            &ldquo;{questionData.question}&rdquo;
          </p>

          {questionData.evaluationHints.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#64748B]">
              <span className="font-medium text-[#334155]">Signals checked:</span>
              {questionData.evaluationHints.map((hint, idx) => (
                <span key={hint} className="inline-flex items-center gap-3">
                  <span>{hint}</span>
                  {idx < questionData.evaluationHints.length - 1 && (
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 border-t border-[#E5E7EB] pt-4">
            <label
              htmlFor={`interviewer-answer-${compact ? 'cs' : 'wf'}`}
              className="block text-[12px] font-medium text-[#334155]"
            >
              Your Answer
            </label>
            <textarea
              id={`interviewer-answer-${compact ? 'cs' : 'wf'}`}
              rows={3}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              maxLength={2000}
              placeholder="Write how you would approach or solve this question..."
              className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] leading-[1.6] text-[#1F2937] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11.5px] text-[#64748B]">
                {answer.trim().length}/2000 characters
              </span>
              <button
                type="button"
                onClick={handleEvaluateAnswer}
                disabled={loadingEval || answer.trim().length < 15}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#1F2937] px-5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {loadingEval ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Evaluating...</span>
                  </>
                ) : (
                  <span>Evaluate Answer</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Structured Evaluation Output */}
      {evaluation && (
        <div
          aria-live="polite"
          className="mt-5 rounded-lg border border-[#2563EB]/30 bg-white p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div>
              <p className="text-[12px] font-medium text-[#2563EB]">
                Structured Assessment
              </p>
              <p className="mt-1 font-display text-[22px] font-normal text-[#1F2937]">
                {evaluation.verdict}
              </p>
            </div>
            <div className="text-right">
              <p className="tabular-nums font-display text-[30px] leading-none text-[#2563EB]">
                {evaluation.overallScore}/5
              </p>
              <p className="mt-1 text-[11px] text-[#64748B]">Rubric Score</p>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-[1.65] text-[#334155]">
            {evaluation.communicationSummary}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
              <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#10B981]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Strengths</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-[13px] leading-[1.55] text-[#334155]">
                {evaluation.strengths.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
              <p className="text-[12px] font-medium text-[#2563EB]">
                Areas to Sharpen
              </p>
              <ul className="mt-2 space-y-1.5 text-[13px] leading-[1.55] text-[#334155]">
                {evaluation.improvements.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {evaluation.recommendedNextStep && (
            <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[13px] text-[#334155]">
              <span className="font-medium text-[#1F2937]">Next step:</span>{' '}
              {evaluation.recommendedNextStep}
            </p>
          )}

          <p className="mt-2 text-[11.5px] text-[#64748B]">
            AI-generated draft evaluation · Human review recommended before any hiring decision.
          </p>
        </div>
      )}
    </div>
  );
}

export function AiStudioDemo() {
  const [idea, setIdea] = useState(
    'A calm fragrance discovery kit that recommends three scents from a 60-second preference quiz.',
  );
  const [audience, setAudience] = useState<string>('Gen Z Shoppers');
  const [tone, setTone] = useState<string>('Minimal Editorial');
  const [refinement, setRefinement] = useState('');
  const [preview, setPreview] = useState<StudioPreviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (withRefinement = false) => {
    setError(null);
    setLoading(true);
    try {
      const result = await postAiJson<StudioPreviewResponse>(
        '/api/ai/studio/preview',
        {
          idea: idea.trim(),
          audience,
          tone,
          refinement: withRefinement ? refinement.trim() : '',
        },
      );
      if (!result.ok) {
        setError(result.error);
        return;
      }
      const payload = result.data;
      if (!payload.headline || !payload.summary) {
        setError('Received an incomplete preview from the live AI API.');
        return;
      }
      setPreview({
        headline: payload.headline,
        tagline: payload.tagline || '',
        summary: payload.summary,
        highlights: Array.isArray(payload.highlights) ? payload.highlights : [],
        callToAction: payload.callToAction || 'Explore Preview',
        personalisationRationale: payload.personalisationRationale || '',
      });
      if (withRefinement) {
        setRefinement('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2563EB]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live AI Studio API Demo</span>
          </p>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Enter a product idea, audience, and tone to generate and refine a live personalised concept preview.
          </p>
        </div>
        {preview && (
          <button
            type="button"
            onClick={() => {
              setPreview(null);
              setRefinement('');
              setError(null);
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#CBD5E1] px-3 py-1.5 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#1F2937] hover:text-[#1F2937]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="studio-idea-input"
            className="block text-[12px] font-medium text-[#334155]"
          >
            Product or Experience Idea
          </label>
          <textarea
            id="studio-idea-input"
            rows={2}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            maxLength={400}
            className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] leading-[1.55] text-[#1F2937] focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="studio-audience-select"
              className="block text-[12px] font-medium text-[#334155]"
            >
              Target Audience
            </label>
            <select
              id="studio-audience-select"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#1F2937] focus:border-[#2563EB] focus:outline-none"
            >
              {STUDIO_AUDIENCES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="studio-tone-select"
              className="block text-[12px] font-medium text-[#334155]"
            >
              Tone / Style
            </label>
            <select
              id="studio-tone-select"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#1F2937] focus:border-[#2563EB] focus:outline-none"
            >
              {STUDIO_TONES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleGenerate(false)}
          disabled={loading || idea.trim().length < 8}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Generating Preview...</span>
            </>
          ) : (
            <span>{preview ? 'Regenerate Preview' : 'Generate Personalised Preview'}</span>
          )}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {preview && (
        <div
          aria-live="polite"
          className="rounded-xl border border-[#2563EB]/30 bg-[#0F172A] p-6 text-[#F8F9FA]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#60A5FA]">
            <span>{audience} · {tone}</span>
            <span>Live AI Preview</span>
          </div>

          <h4 className="mt-3 font-display text-[26px] font-normal leading-[1.15] tracking-[-0.02em] text-[#F8F9FA]">
            {preview.headline}
          </h4>

          {preview.tagline && (
            <p className="mt-1.5 text-[14px] font-medium text-[#CBD5E1]">
              {preview.tagline}
            </p>
          )}

          <p className="mt-3 text-[14px] leading-[1.65] text-[#E2E8F0]">
            {preview.summary}
          </p>

          {preview.highlights.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-[#334155] pt-4 text-[13px] text-[#CBD5E1] sm:grid-cols-3">
              {preview.highlights.map((item) => (
                <li key={item} className="rounded-md border border-[#334155] bg-[#1E293B] px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex rounded-md bg-[#2563EB] px-4 py-2 text-[12.5px] font-medium text-white">
              {preview.callToAction}
            </span>
            {preview.personalisationRationale && (
              <p className="max-w-[46ch] text-[12px] text-[#94A3B8]">
                {preview.personalisationRationale}
              </p>
            )}
          </div>

          {/* Refinement Loop */}
          <div className="mt-5 flex flex-col gap-2 border-t border-[#334155] pt-4 sm:flex-row">
            <input
              type="text"
              value={refinement}
              onChange={(e) => setRefinement(e.target.value)}
              maxLength={240}
              placeholder="Refine output (e.g., Make it calmer and emphasize trust)"
              className="flex-1 rounded-md border border-[#334155] bg-[#1E293B] px-3.5 py-2 text-[13px] text-[#F8F9FA] placeholder:text-[#94A3B8] focus:border-[#60A5FA] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => handleGenerate(true)}
              disabled={loading || refinement.trim().length < 3}
              className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-md border border-[#475569] bg-[#F8F9FA] px-4 py-2 text-[12.5px] font-medium text-[#1F2937] transition-colors hover:bg-[#DBEAFE] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Refine Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const SCENTARO_MODES: Array<{ id: ScentaroMode; label: string; sample: string }> = [
  {
    id: 'chat',
    label: 'AI Assistant & Chat',
    sample: 'Suggest a fresh perfume for office',
  },
  {
    id: 'smart-match',
    label: 'Smart Match',
    sample: 'I like crisp citrus, white tea, and soft woody notes',
  },
  {
    id: 'layering',
    label: 'Layering Studio',
    sample: 'Pair a fresh bergamot scent with a warm evening base',
  },
  {
    id: 'occasion',
    label: 'Occasion Planner',
    sample: 'A calm daytime wedding guest fragrance profile',
  },
  {
    id: 'gift',
    label: 'Gift Finder',
    sample: 'A refined unisex gift for someone who dislikes sweet scents',
  },
];

export function ScentaroAiDemo() {
  const [mode, setMode] = useState<ScentaroMode>('chat');
  const [query, setQuery] = useState('Suggest a fresh perfume for office');
  const [result, setResult] = useState<ScentaroAssistantResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAssistant = async (overrideQuery?: string, overrideMode?: ScentaroMode) => {
    const activeQuery = (overrideQuery ?? query).trim();
    const activeMode = overrideMode ?? mode;
    if (activeQuery.length < 3) return;

    setError(null);
    setLoading(true);
    try {
      const response = await postAiJson<ScentaroAssistantResponse>(
        '/api/ai/scentaro/assistant',
        { query: activeQuery, mode: activeMode },
      );
      if (!response.ok) {
        setError(response.error);
        return;
      }
      if (!response.data.title || !response.data.recommendation) {
        setError('Received an incomplete fragrance recommendation from the AI service.');
        return;
      }
      setResult(response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2563EB]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Scentaro AI Fragrance Studio</span>
          </p>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Explore note profiles, layering ideas, occasions, and gifting guidance — strictly free of unsupported longevity or ingredient claims.
          </p>
        </div>
        {result && (
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setError(null);
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#CBD5E1] px-3 py-1.5 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#1F2937] hover:text-[#1F2937]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Mode tabs */}
      <div
        role="tablist"
        aria-label="Scentaro AI modes"
        className="mt-5 flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-4"
      >
        {SCENTARO_MODES.map((item) => {
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setMode(item.id);
                setQuery(item.sample);
                setError(null);
              }}
              className={`min-h-[36px] rounded-md border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                active
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#1F2937] hover:text-[#1F2937]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Prompt Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runAssistant();
        }}
        className="mt-5 flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={400}
          aria-label="Ask Scentaro AI Fragrance Studio"
          placeholder="Suggest a fresh perfume for office..."
          className="flex-1 rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] text-[#1F2937] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || query.trim().length < 3}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#2563EB] px-6 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Finding Scent...</span>
            </>
          ) : (
            <span>Ask Scentaro AI</span>
          )}
        </button>
      </form>

      {/* Quick prompts */}
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          'Suggest a fresh perfume for office',
          'Warm evening dinner scent pairing',
          'Minimal gift for a college friend',
        ].map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => {
              setQuery(prompt);
              void runAssistant(prompt, mode);
            }}
            className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-[11.5px] text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div
          aria-live="polite"
          className="mt-5 rounded-xl border border-[#2563EB]/25 bg-[#F8FAFC] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E7EB] pb-4">
            <div>
              <p className="text-[12px] font-medium text-[#2563EB]">
                {result.scentFamily}
              </p>
              <h4 className="mt-1 font-display text-[24px] font-normal leading-[1.2] text-[#1F2937]">
                {result.title}
              </h4>
            </div>
            <span className="text-[11.5px] text-[#64748B]">Live API Output</span>
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.68] text-[#334155]">
            {result.recommendation}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                Top Notes
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#1F2937]">
                {result.notes.top.join(' · ') || '—'}
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                Heart Notes
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#1F2937]">
                {result.notes.heart.join(' · ') || '—'}
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                Base Notes
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#1F2937]">
                {result.notes.base.join(' · ') || '—'}
              </p>
            </div>
          </div>

          {result.whyItFits.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-[13px] leading-[1.55] text-[#334155]">
              {result.whyItFits.map((reason) => (
                <li key={reason}>• {reason}</li>
              ))}
            </ul>
          )}

          {result.tip && (
            <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[13px] text-[#334155]">
              <span className="font-medium text-[#1F2937]">{result.tipLabel}:</span>{' '}
              {result.tip}
            </p>
          )}

          <p className="mt-2 text-[11.5px] text-[#64748B]">
            {result.disclaimer}
          </p>
        </div>
      )}
    </div>
  );
}
