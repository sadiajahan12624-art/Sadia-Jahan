import React from 'react';
import { Gem, Mail, Map, Zap } from 'lucide-react';
import { MARKETING_CHANNELS, TERRITORY_DEMAND } from '../data/atelierData';
import { CurrencyCode } from '../types/atelier';
import { formatCurrency } from '../utils/formatters';

interface MarketingTerritoryLoyaltyProps {
  currency: CurrencyCode;
  onInviteVips: () => void;
  onInspectCustomers?: () => void;
}

export const MarketingTerritoryLoyalty: React.FC<MarketingTerritoryLoyaltyProps> = ({
  currency,
  onInviteVips,
  onInspectCustomers,
}) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Marketing ROAS Panel */}
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-2 gap-2">
            <h2 className="font-display text-[20px] text-on-surface font-semibold">
              Marketing ROAS
            </h2>
            <span className="text-[11px] px-2 py-0.5 rounded bg-primary/10 text-primary font-bold font-data tabular-nums whitespace-nowrap">
              Ad spend: {formatCurrency(420_000, currency, { compact: true })}
            </span>
          </div>
          <p className="text-[13px] text-on-surface-variant mb-4">
            Paid multichannel campaign conversion across Dhaka affluent clusters.
          </p>

          <div className="space-y-4">
            {MARKETING_CHANNELS.map((ch) => (
              <div key={ch.id}>
                <div className="flex justify-between text-[12px] mb-1 gap-2">
                  <span className="font-semibold text-on-surface truncate">{ch.name}</span>
                  <span className={`font-data font-bold tabular-nums whitespace-nowrap ${ch.textClass}`}>
                    {ch.roas}
                  </span>
                </div>
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div
                    className={`${ch.barClass} h-full rounded-full`}
                    style={{ width: `${ch.progressPct}%` }}
                  />
                </div>
                <span className="text-[12px] text-on-surface-variant block mt-1 tabular-nums">
                  {ch.note
                    ? ch.note
                    : `${formatCurrency(ch.spendBdt, currency, { withSpace: true })} spend → ${formatCurrency(
                        ch.attributedBdt,
                        currency,
                        { withSpace: true }
                      )} attributed`}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 mt-2">
          <span className="text-[11.5px] text-primary font-semibold flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>
              CAC dropped by {formatCurrency(140, currency)} per acquired client
            </span>
          </span>
        </div>
      </div>

      {/* Territory Demand Panel */}
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-display text-[20px] text-on-surface font-semibold">
              Territory Demand
            </h2>
            <Map className="w-5 h-5 text-primary" />
          </div>
          <p className="text-[13px] text-on-surface-variant mb-4">
            Regional order concentration for Nuraya couture drops.
          </p>

          <div className="space-y-3.5">
            {TERRITORY_DEMAND.map((region) => (
              <div key={region.id}>
                <div className="flex items-center justify-between text-[13px] mb-1 gap-2">
                  <span className="font-semibold text-on-surface truncate">{region.name}</span>
                  <span className="font-data text-on-surface font-bold tabular-nums whitespace-nowrap">
                    {region.percentage}%{' '}
                    <span className="text-on-surface-variant font-normal">
                      ({formatCurrency(region.amountBdt, currency, { compact: true, withSpace: true })})
                    </span>
                  </span>
                </div>
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div
                    className={`${region.barClass} h-full rounded-full`}
                    style={{ width: `${region.percentage}%` }}
                  />
                </div>
                {region.hubsNote && (
                  <span className="text-[11px] text-on-surface-variant block mt-1">
                    {region.hubsNote}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 mt-2">
          <span className="text-[12.5px] text-on-surface-variant">
            Free Gulshan VIP fitting on orders over {formatCurrency(15_000, currency)}
          </span>
        </div>
      </div>

      {/* Nuraya Royale Loyalty Panel */}
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-display text-[20px] text-on-surface font-semibold">
              Nuraya Royale Loyalty
            </h2>
            <Gem className="w-5 h-5 text-primary" />
          </div>
          <p className="text-[13px] text-on-surface-variant mb-4">
            High Net-Worth Client retention &amp; bespoke tailoring metrics.
          </p>

          <div className="p-4 rounded-xl bg-surface-container-low mb-4">
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-display text-[24px] font-bold text-on-surface tabular-nums">
                38.4%
              </span>
              <span className="text-[11px] text-primary font-bold uppercase tracking-wider">
                High Retention
              </span>
            </div>
            <span className="text-[12.5px] text-on-surface-variant">
              Repeat purchase rate within 90 days. Industry average is 19%.
            </span>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onInspectCustomers}
              className="w-full flex items-center justify-between text-left hover:bg-surface-container-low/70 p-1 -mx-1 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary shrink-0" />
                <span className="text-[12.5px] font-semibold text-on-surface">
                  Royale Noir ({formatCurrency(100_000, currency, { compact: true })}+ LTV)
                </span>
              </div>
              <span className="font-data text-[12px] font-bold text-on-surface tabular-nums">
                142 members
              </span>
            </button>

            <button
              type="button"
              onClick={onInspectCustomers}
              className="w-full flex items-center justify-between text-left hover:bg-surface-container-low/70 p-1 -mx-1 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary-container shrink-0" />
                <span className="text-[12.5px] font-semibold text-on-surface">
                  Gold Privilège ({formatCurrency(50_000, currency, { compact: true })}+ LTV)
                </span>
              </div>
              <span className="font-data text-[12px] font-bold text-on-surface tabular-nums">
                388 members
              </span>
            </button>

            <button
              type="button"
              onClick={onInspectCustomers}
              className="w-full flex items-center justify-between text-left hover:bg-surface-container-low/70 p-1 -mx-1 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-outline shrink-0" />
                <span className="text-[12.5px] font-semibold text-on-surface">
                  Atelier Member
                </span>
              </div>
              <span className="font-data text-[12px] font-bold text-on-surface tabular-nums">
                1,894 members
              </span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onInviteVips}
          className="w-full mt-4 py-2.5 bg-primary text-on-primary hover:bg-on-primary-container rounded-lg text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
        >
          <Mail className="w-4 h-4" />
          <span>Invite Royale VIPs to Eid Gala</span>
        </button>
      </div>
    </section>
  );
};
