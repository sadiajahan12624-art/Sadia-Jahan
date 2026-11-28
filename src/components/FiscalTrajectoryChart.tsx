import React, { useMemo, useState } from 'react';
import { LineChart } from 'lucide-react';
import { CHART_DATA } from '../data/atelierData';
import { CurrencyCode, MetricKey, TimeframeKey } from '../types/atelier';
import { formatCurrency } from '../utils/formatters';

interface FiscalTrajectoryChartProps {
  currency: CurrencyCode;
}

const TIMEFRAMES: { key: TimeframeKey; label: string; accent?: boolean }[] = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'eid', label: 'Eid Surge', accent: true },
];

const METRICS: { key: MetricKey; label: string; dotClass: string }[] = [
  { key: 'gross', label: 'Gross Sales (BDT)', dotClass: 'bg-primary-fixed' },
  { key: 'net', label: 'Net Revenue', dotClass: 'bg-primary' },
  { key: 'expenses', label: 'Operating Expenses', dotClass: 'bg-secondary' },
  { key: 'profit', label: 'Net Profit', dotClass: 'bg-tertiary' },
];

export const FiscalTrajectoryChart: React.FC<FiscalTrajectoryChartProps> = ({ currency }) => {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('monthly');
  const [metric, setMetric] = useState<MetricKey>('gross');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = CHART_DATA[timeframe][metric];

  const { linePath, areaPath, coords, yTicks } = useMemo(() => {
    const width = 600;
    const height = 200;
    const pts = series.points;
    const computed = pts.map((pt, index) => {
      const x = (index / (pts.length - 1)) * width;
      const clampedRatio = Math.min(1, Math.max(0, pt.valueBdt / series.yMax));
      const y = height - clampedRatio * (height - 10);
      return { x, y, ...pt };
    });

    const line = computed
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L ${width} ${height} L 0 ${height} Z`;

    const ticks = [1, 0.75, 0.5, 0.25, 0].map((frac) =>
      frac === 0
        ? currency === 'USD'
          ? '$ 0'
          : '৳ 0'
        : formatCurrency(series.yMax * frac, currency, { compact: true, withSpace: true })
    );

    return { linePath: line, areaPath: area, coords: computed, yTicks: ticks };
  }, [series, currency]);

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
          <div>
            <h2 className="font-display text-[20px] leading-snug text-on-surface font-semibold">
              Fiscal Trajectory &amp; Revenue Projection
            </h2>
            <p className="text-[13px] text-on-surface-variant">
              Real-time revenue consolidation across digital atelier &amp; Gulshan salon.
            </p>
          </div>

          {/* Timeframe Selector */}
          <div className="flex items-center bg-surface-container-high p-1 rounded-xl self-start sm:self-auto">
            {TIMEFRAMES.map((tf) => {
              const isActive = timeframe === tf.key;
              return (
                <button
                  key={tf.key}
                  type="button"
                  onClick={() => {
                    setTimeframe(tf.key);
                    setHoveredIdx(null);
                  }}
                  className={`px-3 py-1 text-[11px] rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'font-bold bg-surface-container-lowest text-primary shadow-xs'
                      : tf.accent
                      ? 'text-secondary font-medium hover:text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  <span>{tf.label}</span>
                  {tf.accent && <span className="w-1.5 h-1.5 rounded-full bg-secondary" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Metric Toggle Buttons */}
        <div className="flex flex-wrap gap-2 pt-2 pb-6">
          {METRICS.map((m) => {
            const isActive = metric === m.key;
            const label =
              m.key === 'gross'
                ? `Gross Sales (${currency})`
                : m.label;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMetric(m.key)}
                className={`px-3.5 py-1.5 rounded-lg text-[12px] transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary text-on-primary font-semibold shadow-xs'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${m.dotClass}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive SVG Chart */}
        <div className="relative w-full h-64 pt-4">
          {/* Background Reference Grids */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-45">
            {yTicks.map((tick, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="font-data text-[11px] text-outline w-14 shrink-0 tabular-nums">
                  {tick}
                </span>
                <div className="w-full h-px bg-surface-container-high" />
              </div>
            ))}
          </div>

          <div className="pl-16 h-full relative">
            <svg
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 600 200"
              role="img"
              aria-label="Fiscal trajectory line chart"
            >
              <defs>
                <linearGradient id={`chartGrad-${metric}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={series.gradientStart} stopOpacity="0.32" />
                  <stop offset="100%" stopColor={series.gradientStart} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <path d={areaPath} fill={`url(#chartGrad-${metric})`} />
              <path
                d={linePath}
                fill="none"
                stroke={series.stroke}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3.5"
              />

              {/* Highlighted & Interactive Data Points */}
              {coords.map((pt, idx) => {
                const isHovered = hoveredIdx === idx;
                const isCurrent = pt.highlighted === 'current';
                const isProjected = pt.highlighted === 'projected';
                return (
                  <g key={pt.label}>
                    {(isHovered || isCurrent) && (
                      <line
                        x1={pt.x}
                        x2={pt.x}
                        y1={pt.y}
                        y2={200}
                        stroke={series.stroke}
                        strokeDasharray="3 3"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 7 : isCurrent ? 6 : isProjected ? 5 : 4}
                      fill={isCurrent || isHovered ? '#ffffff' : series.stroke}
                      stroke={series.stroke}
                      strokeWidth={isCurrent || isHovered ? 3.5 : 0}
                      opacity={isCurrent || isProjected || isHovered ? 1 : 0}
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={18}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => setHoveredIdx(idx === hoveredIdx ? null : idx)}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Hover Tooltip */}
            {activePoint && (
              <div
                className="absolute top-0 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-3 py-1.5 rounded-lg shadow-md pointer-events-none z-10 whitespace-nowrap"
                style={{ left: `${(activePoint.x / 600) * 100}%` }}
              >
                <div className="text-[11px] opacity-80">{activePoint.label}</div>
                <div className="font-data text-[13px] font-bold tabular-nums">
                  {formatCurrency(activePoint.valueBdt, currency, { withSpace: true })}
                </div>
              </div>
            )}

            {/* X-Axis Labels */}
            <div className="flex justify-between text-[11px] text-on-surface-variant pt-2 gap-1">
              {coords.map((pt, idx) => (
                <span
                  key={pt.label}
                  className={`truncate ${
                    idx === 3
                      ? 'text-primary font-bold'
                      : idx === 4
                      ? 'text-secondary font-bold'
                      : ''
                  }`}
                >
                  <span className="hidden sm:inline">{pt.label}</span>
                  <span className="sm:hidden">{pt.shortLabel.split(' ')[0]}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Insight Banner */}
      <div className="mt-8 pt-4 bg-surface-container-low px-4 py-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LineChart className="w-4 h-4 text-primary shrink-0" />
          <span
            className="text-[13px] text-on-surface font-medium"
            dangerouslySetInnerHTML={{ __html: series.insightHtml }}
          />
        </div>
        <span className="text-[11px] text-on-surface-variant font-data whitespace-nowrap">
          Verified by ERP Dhaka Node
        </span>
      </div>
    </div>
  );
};
