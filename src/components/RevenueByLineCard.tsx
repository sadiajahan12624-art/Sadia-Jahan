import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { REVENUE_BY_LINE } from '../data/atelierData';
import { CurrencyCode } from '../types/atelier';
import { formatCurrency } from '../utils/formatters';

interface RevenueByLineCardProps {
  currency: CurrencyCode;
  onInspectInventory: () => void;
}

export const RevenueByLineCard: React.FC<RevenueByLineCardProps> = ({
  currency,
  onInspectInventory,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const circumference = 2 * Math.PI * 40; // 251.327

  let cumulativePct = 0;
  const segments = REVENUE_BY_LINE.map((line) => {
    const dashLen = (line.percentage / 100) * circumference;
    const dashOffset = -(cumulativePct / 100) * circumference;
    cumulativePct += line.percentage;
    return { ...line, dashLen, dashOffset };
  });

  const activeLine = REVENUE_BY_LINE.find((l) => l.id === activeId);

  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-3">
          <h2 className="font-display text-[20px] leading-snug text-on-surface font-semibold">
            Revenue by Line
          </h2>
          <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
            Couture Share
          </span>
        </div>
        <p className="text-[13px] text-on-surface-variant mb-6">
          Real-time SKU portfolio sales contribution for Ramadan &amp; Eid collections.
        </p>

        {/* Donut Visual */}
        <div className="flex items-center justify-center my-2 relative">
          <svg className="w-44 h-44 -rotate-90 transform" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="transparent" r="40" stroke="#f4e5e0" strokeWidth="12" />
            {segments.map((seg) => {
              const isSelected = activeId === seg.id;
              const isDimmed = activeId !== null && !isSelected;
              return (
                <circle
                  key={seg.id}
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="40"
                  stroke={seg.color}
                  strokeDasharray={`${seg.dashLen.toFixed(1)} ${circumference.toFixed(1)}`}
                  strokeDashoffset={seg.dashOffset.toFixed(1)}
                  strokeWidth={isSelected ? 14 : 12}
                  opacity={isDimmed ? 0.35 : 1}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setActiveId(seg.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() => setActiveId(isSelected ? null : seg.id)}
                />
              );
            })}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-6">
            <span className="font-display text-[20px] text-on-surface font-bold leading-none tabular-nums">
              {activeLine
                ? formatCurrency(activeLine.amountBdt, currency, { compact: true })
                : formatCurrency(4_850_000, currency, { compact: true })}
            </span>
            <span className="text-[10.5px] uppercase tracking-wider text-on-surface-variant mt-1 truncate max-w-[100px]">
              {activeLine ? `${activeLine.percentage}% Share` : 'Total Sales'}
            </span>
          </div>
        </div>

        {/* Legend Progress Bars */}
        <div className="space-y-3 mt-6">
          {REVENUE_BY_LINE.map((line) => {
            const isActive = activeId === line.id;
            return (
              <div
                key={line.id}
                onMouseEnter={() => setActiveId(line.id)}
                onMouseLeave={() => setActiveId(null)}
                className={`rounded-lg p-1 -mx-1 transition-colors cursor-pointer ${
                  isActive ? 'bg-surface-container-low' : ''
                }`}
              >
                <div className="flex justify-between text-[12px] mb-1 gap-2">
                  <span className="flex items-center gap-2 text-on-surface font-semibold min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: line.color }}
                    />
                    <span className="truncate">{line.name}</span>
                  </span>
                  <span className="font-data text-on-surface font-bold tabular-nums whitespace-nowrap">
                    {line.percentage}%{' '}
                    <span className="text-on-surface-variant font-normal">
                      ({formatCurrency(line.amountBdt, currency, { compact: true })})
                    </span>
                  </span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`${line.barClass} h-full rounded-full transition-all`}
                    style={{ width: `${line.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-5 text-center">
        <button
          type="button"
          onClick={onInspectInventory}
          className="inline-flex items-center gap-1.5 text-primary text-[11px] uppercase tracking-wider font-bold hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <span>Inspect Atelier SKU Inventory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
