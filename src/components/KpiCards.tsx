import React from 'react';
import {
  Inbox,
  Receipt,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { CurrencyCode } from '../types/atelier';
import { formatCurrency } from '../utils/formatters';

interface KpiCardsProps {
  currency: CurrencyCode;
  grossRevenueBdt: number;
  netProfitBdt: number;
  expensesBdt: number;
  activeOrdersCount: number;
  onTimeRate: number;
}

const REVENUE_SPARK_BARS = [
  { label: 'Nov', pct: 40, opacity: 'bg-primary/20' },
  { label: 'Dec', pct: 55, opacity: 'bg-primary/20' },
  { label: 'Jan', pct: 48, opacity: 'bg-primary/30' },
  { label: 'Feb', pct: 65, opacity: 'bg-primary/40' },
  { label: 'Mar', pct: 78, opacity: 'bg-primary/50' },
  { label: 'Apr', pct: 70, opacity: 'bg-primary/60' },
  { label: 'May', pct: 95, opacity: 'bg-primary' },
];

export const KpiCards: React.FC<KpiCardsProps> = ({
  currency,
  grossRevenueBdt,
  netProfitBdt,
  expensesBdt,
  activeOrdersCount,
  onTimeRate,
}) => {
  const marginPct = ((netProfitBdt / grossRevenueBdt) * 100).toFixed(1);
  const symbol = currency === 'USD' ? '$' : '৳';
  const grossNumeric = formatCurrency(grossRevenueBdt, currency).replace(/^[$৳]/, '');
  const profitNumeric = formatCurrency(netProfitBdt, currency).replace(/^[$৳]/, '');
  const expensesNumeric = formatCurrency(expensesBdt, currency).replace(/^[$৳]/, '');

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {/* KPI 1: Total Gross Revenue */}
      <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium block">
              Total Gross Revenue
            </span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="font-display text-[20px] text-primary font-bold">{symbol}</span>
              <span className="font-display text-[30px] sm:text-[32px] leading-tight text-on-surface font-semibold tracking-tight tabular-nums">
                {grossNumeric}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <div className="my-3 h-8 w-full flex items-end gap-1" aria-label="7-month revenue growth trend">
          {REVENUE_SPARK_BARS.map((bar) => (
            <div
              key={bar.label}
              title={`${bar.label}: ${bar.pct}% peak velocity`}
              style={{ height: `${bar.pct}%` }}
              className={`flex-1 ${bar.opacity} rounded-t-sm transition-opacity`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-[13px] pt-2 gap-2">
          <span className="inline-flex items-center gap-1 text-primary font-bold whitespace-nowrap">
            <TrendingUp className="w-3.5 h-3.5" /> +24.8%
          </span>
          <span className="text-on-surface-variant truncate">Ramadan Preorder Surge</span>
        </div>
      </div>

      {/* KPI 2: Net Profit */}
      <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium block">
              Net Profit
            </span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="font-display text-[20px] text-primary font-bold">{symbol}</span>
              <span className="font-display text-[30px] sm:text-[32px] leading-tight text-on-surface font-semibold tracking-tight tabular-nums">
                {profitNumeric}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="my-3 h-8 w-full flex items-center">
          <svg className="w-full h-8 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 25">
            <path
              className="text-primary"
              d="M0,20 Q20,18 35,12 T70,10 T100,3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle className="fill-primary" cx="100" cy="3" r="3" />
          </svg>
        </div>

        <div className="flex items-center justify-between text-[13px] pt-2 gap-2">
          <span className="font-bold text-on-surface tabular-nums whitespace-nowrap">
            Margin {marginPct}%
          </span>
          <span className="text-on-surface-variant truncate">Post-Kari Artisanal Costs</span>
        </div>
      </div>

      {/* KPI 3: Operational Expenses */}
      <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium block">
              Operational Expenses
            </span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="font-display text-[20px] text-secondary font-bold">{symbol}</span>
              <span className="font-display text-[30px] sm:text-[32px] leading-tight text-on-surface font-semibold tracking-tight tabular-nums">
                {expensesNumeric}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors shrink-0">
            <Receipt className="w-5 h-5" />
          </div>
        </div>

        <div className="my-3.5 space-y-1">
          <div className="flex h-2 w-full rounded-full overflow-hidden bg-surface-container-high">
            <div
              className="bg-secondary"
              style={{ width: '48%' }}
              title={`Fabrics: ${formatCurrency(1_400_000, currency, { compact: true })}`}
            />
            <div
              className="bg-primary-container"
              style={{ width: '23%' }}
              title={`Artisans: ${formatCurrency(680_000, currency, { compact: true })}`}
            />
            <div
              className="bg-tertiary-container"
              style={{ width: '14%' }}
              title={`Marketing: ${formatCurrency(420_000, currency, { compact: true })}`}
            />
            <div
              className="bg-outline"
              style={{ width: '15%' }}
              title={`Logistics: ${formatCurrency(429_750, currency, { compact: true })}`}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] pt-1 text-on-surface-variant tabular-nums">
          <span>Fabrics {formatCurrency(1_400_000, currency, { compact: true })}</span>
          <span>Artisans {formatCurrency(680_000, currency, { compact: true })}</span>
          <span>Transit {formatCurrency(429_750, currency, { compact: true })}</span>
        </div>
      </div>

      {/* KPI 4: Active Eid Orders */}
      <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium block">
              Active Eid Orders
            </span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="font-display text-[30px] sm:text-[32px] leading-tight text-on-surface font-semibold tracking-tight tabular-nums">
                {activeOrdersCount.toLocaleString('en-US')}
              </span>
              <span className="text-[13px] text-on-surface-variant">parcels</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
            <Inbox className="w-5 h-5" />
          </div>
        </div>

        <div className="my-3 flex items-center justify-between">
          <div className="w-full bg-surface-container-high rounded-full h-2 overflow-hidden">
            <div className="bg-primary h-2 rounded-full" style={{ width: `${onTimeRate}%` }} />
          </div>
          <span className="ml-3 font-data text-[13px] text-primary font-bold tabular-nums shrink-0">
            {onTimeRate.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] pt-1 gap-2">
          <span className="text-primary font-bold whitespace-nowrap">Dhaka &amp; National Hub</span>
          <span className="text-on-surface-variant truncate">Pathao · RedX Direct</span>
        </div>
      </div>
    </section>
  );
};
