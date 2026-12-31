import { GoogleGenAI } from '@google/genai';

export const GEMINI_MODEL = 'gemini-3.5-flash-lite';

export interface VercelReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

export interface VercelRes {
  status: (code: number) => VercelRes;
  json: (body: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: VercelReq): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string') return forwarded.split(',')[0].trim() || 'unknown';
  if (Array.isArray(forwarded) && forwarded[0]) return forwarded[0].split(',')[0].trim() || 'unknown';
  return 'unknown';
}

export function enforcePostAndRateLimit(req: VercelReq, res: VercelRes): boolean {
  if (req.method !== 'POST') {
    res.setHeader?.('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return false;
  }

  const key = getClientIp(req);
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

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export function parseRequestBody(body: unknown): unknown {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body;
}

export function mapUpstreamError(error: unknown): { status: number; message: string } {
  const errObj = (error && typeof error === 'object' ? error : {}) as {
    status?: number;
    code?: number;
    message?: string;
  };
  const status =
    typeof errObj.status === 'number'
      ? errObj.status
      : typeof errObj.code === 'number'
        ? errObj.code
        : 500;
  const rawMessage = typeof errObj.message === 'string' ? errObj.message : '';
  console.error('[Vercel AI API error]', { status, message: rawMessage.slice(0, 180) });

  if (
    status === 401 ||
    status === 403 ||
    rawMessage.includes('PERMISSION_DENIED') ||
    rawMessage.includes('API_KEY_INVALID')
  ) {
    return {
      status: 403,
      message: 'API key check failed. Please verify GEMINI_API_KEY in Vercel Environment Variables.',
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
