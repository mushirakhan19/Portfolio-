import type { VercelReq, VercelRes } from './_lib/gemini.ts';

export default function handler(_req: VercelReq, res: VercelRes) {
  res.status(200).json({ ok: true });
}
