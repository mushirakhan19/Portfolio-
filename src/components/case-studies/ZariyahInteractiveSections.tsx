import { useState } from 'react';
import { Pencil, RotateCcw } from 'lucide-react';
import {
  ZARIYAH_PRIORITISATION_FACTORS,
  ZARIYAH_QUADRANT_OPTIONS,
  type ImpactEffortQuadrant,
  type ZariyahCustomerQuote,
  type ZariyahMetricRow,
  type ZariyahRiceInputs,
} from '../../data/zariyahCaseStudy';
import {
  calculateRiceScore,
  countMetricStatuses,
  getMetricRowStatus,
  getMetricStatusLabel,
  hasRicePartialInput,
} from '../../utils/zariyah';

interface ZariyahPrioritisationSectionProps {
  factors: Record<string, string>;
  onChangeFactor: (id: string, value: string) => void;
  riceInputs: ZariyahRiceInputs;
  onChangeRice: (field: keyof ZariyahRiceInputs, value: string) => void;
  quadrant: ImpactEffortQuadrant;
  onChangeQuadrant: (quadrant: ImpactEffortQuadrant) => void;
  onResetPrioritisation: () => void;
}

export function ZariyahPrioritisationSection({
  factors,
  onChangeFactor,
  riceInputs,
  onChangeRice,
  quadrant,
  onChangeQuadrant,
  onResetPrioritisation,
}: ZariyahPrioritisationSectionProps) {
  const [editingFactors, setEditingFactors] = useState(false);
  const riceScore = calculateRiceScore(riceInputs);
  const hasPartialRice = hasRicePartialInput(riceInputs);

  return (
    <div className="space-y-12">
      {/* Five decision dimensions */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-[22px] font-normal text-[#141216]">
            Evaluation criteria
          </h3>
          <button
            type="button"
            onClick={() => setEditingFactors((prev) => !prev)}
            className="inline-flex min-h-[34px] items-center gap-1.5 text-[13px] font-medium text-[#5C4673] transition-colors hover:text-[#141216]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{editingFactors ? 'Done editing' : 'Edit assessments'}</span>
          </button>
        </div>

        <div className="overflow-x-auto border-t border-[#141216]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DCD7CE] text-[11px] uppercase tracking-[0.08em] text-[#6A645E]">
                <th scope="col" className="w-[24%] py-3.5 pr-6 font-medium">
                  Factor
                </th>
                <th scope="col" className="w-[40%] py-3.5 pr-6 font-medium">
                  Guiding question
                </th>
                <th scope="col" className="w-[36%] py-3.5 font-medium">
                  Assessment (editable)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E3DC]">
              {ZARIYAH_PRIORITISATION_FACTORS.map((factor) => {
                const value = factors[factor.id] ?? factor.defaultAssessment;
                return (
                  <tr key={factor.id} className="align-top">
                    <td className="py-4 pr-6 text-[14px] font-medium text-[#141216]">
                      {factor.label}
                    </td>
                    <td className="py-4 pr-6 text-[14px] leading-[1.6] text-[#56504A]">
                      {factor.guidingQuestion}
                    </td>
                    <td className="py-4 text-[14px] leading-[1.6] text-[#56504A]">
                      {editingFactors ? (
                        <textarea
                          rows={2}
                          value={value}
                          onChange={(e) => onChangeFactor(factor.id, e.target.value)}
                          aria-label={`${factor.label} assessment`}
                          className="w-full border border-[#CBC5BC] bg-[#FFFFFF] px-3 py-2 text-[13px] text-[#141216] focus:border-[#5C4673] focus:outline-none"
                        />
                      ) : (
                        <span className={value === factor.defaultAssessment ? 'italic text-[#6A645E]' : 'text-[#141216]'}>
                          {value}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* RICE + Impact vs Effort workspace */}
      <div className="grid grid-cols-1 gap-10 border-t border-[#E2DFD9] pt-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[22px] font-normal text-[#141216]">
              RICE prioritisation worksheet
            </h3>
            {(hasPartialRice || quadrant !== 'unassigned') && (
              <button
                type="button"
                onClick={onResetPrioritisation}
                className="inline-flex items-center gap-1 text-[12px] text-[#6A645E] transition-colors hover:text-[#141216]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#56504A]">
            Formula: (Reach × Impact × Confidence%) ÷ Effort. Fields stay blank by default so no score is fabricated before verified data is available.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#3E3A36]">
              <span>Reach (users / period)</span>
              <input
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                placeholder="To be verified"
                value={riceInputs.reach}
                onChange={(e) => onChangeRice('reach', e.target.value)}
                className="min-h-[42px] border border-[#CBC5BC] bg-[#FFFFFF] px-3 text-[14px] font-normal tabular-nums text-[#141216] placeholder:text-[#8E877F]"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#3E3A36]">
              <span>Impact (e.g. 0.25 – 3)</span>
              <input
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                placeholder="To be verified"
                value={riceInputs.impact}
                onChange={(e) => onChangeRice('impact', e.target.value)}
                className="min-h-[42px] border border-[#CBC5BC] bg-[#FFFFFF] px-3 text-[14px] font-normal tabular-nums text-[#141216] placeholder:text-[#8E877F]"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#3E3A36]">
              <span>Confidence (1 – 100%)</span>
              <input
                type="number"
                min="0"
                max="100"
                step="any"
                inputMode="decimal"
                placeholder="To be verified"
                value={riceInputs.confidence}
                onChange={(e) => onChangeRice('confidence', e.target.value)}
                className="min-h-[42px] border border-[#CBC5BC] bg-[#FFFFFF] px-3 text-[14px] font-normal tabular-nums text-[#141216] placeholder:text-[#8E877F]"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#3E3A36]">
              <span>Effort (person-weeks)</span>
              <input
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                placeholder="To be verified"
                value={riceInputs.effort}
                onChange={(e) => onChangeRice('effort', e.target.value)}
                className="min-h-[42px] border border-[#CBC5BC] bg-[#FFFFFF] px-3 text-[14px] font-normal tabular-nums text-[#141216] placeholder:text-[#8E877F]"
              />
            </label>
          </div>

          <div className="mt-5 flex items-baseline justify-between border-t border-[#DCD7CE] pt-4">
            <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
              Calculated RICE score
            </span>
            <span className="font-display text-[22px] tabular-nums text-[#141216]" data-testid="rice-score-readout">
              {riceScore !== null
                ? riceScore
                : hasPartialRice
                  ? 'Complete valid inputs'
                  : 'Pending verified inputs'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <h3 className="font-display text-[22px] font-normal text-[#141216]">
            Impact vs. Effort placement
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#56504A]">
            Qualitative alternative when reliable Reach estimates are unavailable. Select a quadrant only after aligning with design and engineering.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ZARIYAH_QUADRANT_OPTIONS.map((option) => {
              const selected = quadrant === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    onChangeQuadrant(selected ? 'unassigned' : option.id)
                  }
                  className={`flex flex-col items-start border p-4 text-left transition-colors ${
                    selected
                      ? 'border-[#141216] bg-[#141216] text-[#FAF9F7]'
                      : 'border-[#DCD7CE] bg-[#FFFFFF] text-[#141216] hover:border-[#141216]'
                  }`}
                >
                  <span className="text-[13px] font-medium">{option.label}</span>
                  <span
                    className={`mt-1.5 text-[12px] leading-[1.5] ${
                      selected ? 'text-[#DCD7CE]' : 'text-[#6A645E]'
                    }`}
                  >
                    {option.description}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-[12px] text-[#6A645E]">
            Current placement:{' '}
            <span className="font-medium text-[#141216]">
              {quadrant === 'unassigned'
                ? 'Unassigned — pending verified scoring'
                : ZARIYAH_QUADRANT_OPTIONS.find((q) => q.id === quadrant)?.label}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

interface ZariyahVoiceOfCustomerProps {
  quotes: ZariyahCustomerQuote[];
  onChangeQuote: (
    id: string,
    field: keyof Omit<ZariyahCustomerQuote, 'id' | 'isPlaceholder'>,
    value: string,
  ) => void;
  onResetQuotes: () => void;
}

export function ZariyahVoiceOfCustomer({
  quotes,
  onChangeQuote,
  onResetQuotes,
}: ZariyahVoiceOfCustomerProps) {
  const [editing, setEditing] = useState(false);
  const hasCustomQuotes = quotes.some((q) => !q.isPlaceholder);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD9] pb-4">
        <p className="text-[13px] text-[#6A645E]">
          Structured evidence slots — replace placeholders only with verbatim, anonymised customer feedback.
        </p>
        <div className="flex items-center gap-4">
          {hasCustomQuotes ? (
            <button
              type="button"
              onClick={onResetQuotes}
              className="inline-flex min-h-[34px] items-center gap-1.5 text-[12px] text-[#6A645E] transition-colors hover:text-[#141216]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset placeholders</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setEditing((prev) => !prev)}
            className="inline-flex min-h-[34px] items-center gap-1.5 text-[13px] font-medium text-[#5C4673] transition-colors hover:text-[#141216]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{editing ? 'Done editing' : 'Edit quote slots'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {quotes.map((entry, idx) => (
          <article
            key={entry.id}
            className="flex flex-col border border-[#DCD7CE] bg-[#FFFFFF] p-6"
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-[#E7E3DC] pb-3">
              {editing ? (
                <input
                  type="text"
                  value={entry.userLabel}
                  onChange={(e) => onChangeQuote(entry.id, 'userLabel', e.target.value)}
                  aria-label={`Quote ${idx + 1} anonymised user label`}
                  className="w-full border border-[#CBC5BC] px-2.5 py-1 text-[13px] font-medium text-[#141216]"
                />
              ) : (
                <span className="text-[13px] font-medium text-[#141216]">
                  {entry.userLabel}
                </span>
              )}
              <span className="shrink-0 text-[11px] uppercase tracking-[0.06em] text-[#6A645E]">
                {entry.isPlaceholder ? 'Placeholder' : 'Added'}
              </span>
            </div>

            <div className="mt-4 flex-1">
              {editing ? (
                <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.06em] text-[#6A645E]">
                  <span>Exact customer feedback</span>
                  <textarea
                    rows={4}
                    value={entry.quote}
                    onChange={(e) => onChangeQuote(entry.id, 'quote', e.target.value)}
                    className="mt-0.5 w-full border border-[#CBC5BC] px-2.5 py-2 text-[14px] normal-case tracking-normal text-[#141216]"
                  />
                </label>
              ) : (
                <blockquote
                  className={`font-display text-[17px] leading-[1.55] ${
                    entry.isPlaceholder ? 'italic text-[#6A645E]' : 'text-[#141216]'
                  }`}
                >
                  “{entry.quote}”
                </blockquote>
              )}
            </div>

            <dl className="mt-6 space-y-3 border-t border-[#E7E3DC] pt-4 text-[13px]">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.06em] text-[#6A645E]">
                  Feedback source
                </dt>
                <dd className="mt-0.5 text-[#3E3A36]">
                  {editing ? (
                    <input
                      type="text"
                      value={entry.source}
                      onChange={(e) => onChangeQuote(entry.id, 'source', e.target.value)}
                      className="mt-1 w-full border border-[#CBC5BC] px-2.5 py-1.5 text-[13px] text-[#141216]"
                    />
                  ) : (
                    entry.source
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.06em] text-[#6A645E]">
                  Product problem indicated
                </dt>
                <dd className="mt-0.5 text-[#3E3A36]">
                  {editing ? (
                    <input
                      type="text"
                      value={entry.problemIndicated}
                      onChange={(e) =>
                        onChangeQuote(entry.id, 'problemIndicated', e.target.value)
                      }
                      className="mt-1 w-full border border-[#CBC5BC] px-2.5 py-1.5 text-[13px] text-[#141216]"
                    />
                  ) : (
                    entry.problemIndicated
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.06em] text-[#6A645E]">
                  Resulting product insight
                </dt>
                <dd className="mt-0.5 text-[#3E3A36]">
                  {editing ? (
                    <input
                      type="text"
                      value={entry.resultingInsight}
                      onChange={(e) =>
                        onChangeQuote(entry.id, 'resultingInsight', e.target.value)
                      }
                      className="mt-1 w-full border border-[#CBC5BC] px-2.5 py-1.5 text-[13px] text-[#141216]"
                    />
                  ) : (
                    entry.resultingInsight
                  )}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

interface ZariyahMetricsTableProps {
  metrics: ZariyahMetricRow[];
  onChangeMetric: (
    id: string,
    field: 'baseline' | 'postLaunch' | 'period' | 'source',
    value: string,
  ) => void;
  onResetMetrics: () => void;
}

export function ZariyahMetricsTable({
  metrics,
  onChangeMetric,
  onResetMetrics,
}: ZariyahMetricsTableProps) {
  const summary = countMetricStatuses(metrics);
  const hasAnyValue = metrics.some(
    (m) => m.baseline.trim() || m.postLaunch.trim() || m.period.trim() || m.source.trim(),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#E2DFD9] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-[#56504A]">
          <span>
            <strong className="font-medium tabular-nums text-[#141216]">
              {summary.total}
            </strong>{' '}
            defined metrics
          </span>
          <span>
            <strong
              className="font-medium tabular-nums text-[#141216]"
              data-testid="metrics-measured-count"
            >
              {summary.measured}
            </strong>{' '}
            recorded
          </span>
          <span>
            <strong className="font-medium tabular-nums text-[#141216]">
              {summary.toMeasure}
            </strong>{' '}
            to measure
          </span>
        </div>

        {hasAnyValue ? (
          <button
            type="button"
            onClick={onResetMetrics}
            className="inline-flex min-h-[34px] items-center gap-1.5 self-start text-[12px] text-[#6A645E] transition-colors hover:text-[#141216] sm:self-auto"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset metrics</span>
          </button>
        ) : (
          <p className="text-[12px] text-[#6A645E]">
            Click any cell to enter verified data (saved locally in your browser).
          </p>
        )}
      </div>

      <div className="overflow-x-auto border-t border-[#141216]">
        <table className="w-full min-w-[920px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#DCD7CE] text-[11px] uppercase tracking-[0.08em] text-[#6A645E]">
              <th scope="col" className="w-[26%] py-3.5 pr-4 font-medium">
                Metric
              </th>
              <th scope="col" className="w-[14%] py-3.5 pr-3 font-medium">
                Baseline
              </th>
              <th scope="col" className="w-[14%] py-3.5 pr-3 font-medium">
                Post-launch
              </th>
              <th scope="col" className="w-[17%] py-3.5 pr-3 font-medium">
                Measurement period
              </th>
              <th scope="col" className="w-[19%] py-3.5 pr-3 font-medium">
                Data source
              </th>
              <th scope="col" className="w-[10%] py-3.5 font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E3DC]">
            {metrics.map((metric) => {
              const status = getMetricRowStatus(metric);
              return (
                <tr key={metric.id} className="align-top">
                  <td className="py-4 pr-4">
                    <p className="text-[14px] font-medium text-[#141216]">{metric.name}</p>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[#6A645E]">
                      {metric.definition}
                    </p>
                  </td>
                  <td className="py-4 pr-3">
                    <input
                      type="text"
                      value={metric.baseline}
                      placeholder="To measure"
                      aria-label={`${metric.name} baseline`}
                      onChange={(e) => onChangeMetric(metric.id, 'baseline', e.target.value)}
                      className="min-h-[38px] w-full border-b border-[#DCD7CE] bg-transparent px-1 text-[13px] tabular-nums text-[#141216] placeholder:text-[#8E877F] focus:border-[#5C4673] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </td>
                  <td className="py-4 pr-3">
                    <input
                      type="text"
                      value={metric.postLaunch}
                      placeholder="To measure"
                      aria-label={`${metric.name} post-launch result`}
                      onChange={(e) => onChangeMetric(metric.id, 'postLaunch', e.target.value)}
                      className="min-h-[38px] w-full border-b border-[#DCD7CE] bg-transparent px-1 text-[13px] tabular-nums text-[#141216] placeholder:text-[#8E877F] focus:border-[#5C4673] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </td>
                  <td className="py-4 pr-3">
                    <input
                      type="text"
                      value={metric.period}
                      placeholder="e.g. 30 days"
                      aria-label={`${metric.name} measurement period`}
                      onChange={(e) => onChangeMetric(metric.id, 'period', e.target.value)}
                      className="min-h-[38px] w-full border-b border-[#DCD7CE] bg-transparent px-1 text-[13px] text-[#141216] placeholder:text-[#8E877F] focus:border-[#5C4673] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </td>
                  <td className="py-4 pr-3">
                    <input
                      type="text"
                      value={metric.source}
                      placeholder="e.g. GA4 / Shopify"
                      aria-label={`${metric.name} data source`}
                      onChange={(e) => onChangeMetric(metric.id, 'source', e.target.value)}
                      className="min-h-[38px] w-full border-b border-[#DCD7CE] bg-transparent px-1 text-[13px] text-[#141216] placeholder:text-[#8E877F] focus:border-[#5C4673] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </td>
                  <td className="py-4 pt-5 text-[12px] whitespace-nowrap">
                    <span
                      className={
                        status === 'measured'
                          ? 'font-medium text-[#141216]'
                          : status === 'in-progress'
                            ? 'font-medium text-[#5C4673]'
                            : 'text-[#6A645E]'
                      }
                    >
                      {getMetricStatusLabel(status)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
