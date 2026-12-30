import type {
  ZariyahMetricRow,
  ZariyahRiceInputs,
} from '../data/zariyahCaseStudy';

function parsePositiveNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

/**
 * Calculates a RICE score strictly from verified user-supplied values.
 * Returns null if any input is missing, non-numeric, or <= 0 so placeholder
 * states never display fabricated scores.
 */
export function calculateRiceScore(inputs: ZariyahRiceInputs): number | null {
  const reach = parsePositiveNumber(inputs.reach);
  const impact = parsePositiveNumber(inputs.impact);
  const confidenceRaw = parsePositiveNumber(inputs.confidence);
  const effort = parsePositiveNumber(inputs.effort);

  if (reach === null || impact === null || confidenceRaw === null || effort === null) {
    return null;
  }

  // Clamp confidence strictly to a valid percentage range (0, 100].
  if (confidenceRaw > 100) return null;

  const score = (reach * impact * (confidenceRaw / 100)) / effort;
  return Math.round(score * 10) / 10;
}

export function hasRicePartialInput(inputs: ZariyahRiceInputs): boolean {
  return [inputs.reach, inputs.impact, inputs.confidence, inputs.effort].some(
    (value) => value.trim().length > 0,
  );
}

export type MetricRowStatus = 'to-measure' | 'in-progress' | 'measured';

export function getMetricRowStatus(metric: ZariyahMetricRow): MetricRowStatus {
  const hasBaseline = metric.baseline.trim().length > 0;
  const hasPostLaunch = metric.postLaunch.trim().length > 0;
  if (hasBaseline && hasPostLaunch) return 'measured';
  if (hasBaseline || hasPostLaunch) return 'in-progress';
  return 'to-measure';
}

export function getMetricStatusLabel(status: MetricRowStatus): string {
  if (status === 'measured') return 'Recorded';
  if (status === 'in-progress') return 'In progress';
  return 'To measure';
}

export function countMetricStatuses(metrics: readonly ZariyahMetricRow[]): {
  total: number;
  measured: number;
  inProgress: number;
  toMeasure: number;
} {
  let measured = 0;
  let inProgress = 0;
  let toMeasure = 0;

  for (const metric of metrics) {
    const status = getMetricRowStatus(metric);
    if (status === 'measured') measured += 1;
    else if (status === 'in-progress') inProgress += 1;
    else toMeasure += 1;
  }

  return {
    total: metrics.length,
    measured,
    inProgress,
    toMeasure,
  };
}

export function updateMetricField(
  metrics: readonly ZariyahMetricRow[],
  id: string,
  field: 'baseline' | 'postLaunch' | 'period' | 'source',
  value: string,
): ZariyahMetricRow[] {
  return metrics.map((metric) =>
    metric.id === id ? { ...metric, [field]: value } : metric,
  );
}

export function isValidImageFileType(mimeType: string): boolean {
  return ['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(
    mimeType.toLowerCase(),
  );
}

export function getSafeExternalHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}
