import React, { useState } from 'react';
import { Gem, Mail, Search, UserCheck } from 'lucide-react';
import { TERRITORY_DEMAND, VIP_CLIENTS } from '../../data/atelierData';
import { CurrencyCode, VipClient } from '../../types/atelier';
import { formatCurrency } from '../../utils/formatters';

interface CustomersViewProps {
  currency: CurrencyCode;
  onQuickNotice: (msg: string) => void;
}

export const CustomersView: React.FC<CustomersViewProps> = ({ currency, onQuickNotice }) => {
  const [tierFilter, setTierFilter] = useState<'All' | VipClient['tier']>('All');
  const [search, setSearch] = useState('');

  const filteredClients = VIP_CLIENTS.filter((c) => {
    const matchesTier = tierFilter === 'All' ? true : c.tier === tierFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.favoriteLine.toLowerCase().includes(q);
    return matchesTier && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-primary font-bold">
            Clientele · Nuraya Royale Privé
          </span>
          <h1 className="font-display text-[32px] leading-tight text-on-surface font-semibold tracking-tight mt-1">
            Customer Analytics &amp; VIP Retention
          </h1>
          <p className="text-[15px] text-on-surface-variant mt-1">
            Bespoke fitting archives, regional demand across Bangladesh &amp; diaspora, and Royale
            loyalty tiers.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onQuickNotice('Royale Concierge invitations queued for Gulshan Eid Gala Night.')
          }
          className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-on-primary-container transition-colors flex items-center gap-2 self-start md:self-auto shadow-xs whitespace-nowrap"
        >
          <Mail className="w-4 h-4" />
          <span>Invite Royale VIPs to Eid Gala</span>
        </button>
      </div>

      {/* Territory & Retention Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Gem className="w-5 h-5 text-primary" />
              <h2 className="font-display text-[20px] text-on-surface font-semibold">
                Nuraya Royale VIP Directory
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search VIP name or city..."
                  className="bg-surface-container-low pl-8 pr-3 py-1.5 rounded-lg text-[12.5px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex bg-surface-container-high p-1 rounded-xl">
                {(['All', 'Royale Noir', 'Gold Privilège'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] transition-colors whitespace-nowrap ${
                      tierFilter === tier
                        ? 'bg-surface-container-lowest text-primary font-bold shadow-xs'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="divide-y divide-surface-container-high">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[15px] font-semibold text-on-surface">{client.name}</span>
                    <span
                      className={`text-[10.5px] px-2 py-0.5 rounded font-semibold ${
                        client.tier === 'Royale Noir'
                          ? 'bg-primary text-on-primary'
                          : 'bg-primary-container/40 text-on-primary-container'
                      }`}
                    >
                      {client.tier}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-on-surface-variant">
                    {client.city} · Favorite: <strong className="text-on-surface">{client.favoriteLine}</strong>
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Tailoring Note: {client.fittingNote}
                  </p>
                </div>

                <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-1 shrink-0">
                  <span className="font-data text-[15px] font-bold text-primary tabular-nums">
                    {formatCurrency(client.ltvBdt, currency, { withSpace: true })} LTV
                  </span>
                  <span className="text-[11.5px] text-on-surface-variant font-data">
                    {client.ordersCount} orders · {client.lastOrderDate}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onQuickNotice(`Concierge SMS & WhatsApp lookbook sent to ${client.name}`)
                    }
                    className="text-[11px] font-semibold text-primary hover:underline mt-0.5"
                  >
                    Send Private Lookbook
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Concentration */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[20px] text-on-surface font-semibold">
              Territory Breakdown
            </h2>
            <UserCheck className="w-5 h-5 text-primary" />
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low">
            <span className="font-display text-[28px] font-bold text-on-surface tabular-nums">
              38.4%
            </span>
            <p className="text-[12.5px] text-on-surface-variant mt-1">
              90-day repeat couture purchase rate across 2,424 active members.
            </p>
          </div>

          <div className="space-y-4">
            {TERRITORY_DEMAND.map((t) => (
              <div key={t.id}>
                <div className="flex justify-between text-[13px] mb-1">
                  <span className="font-semibold text-on-surface">{t.name}</span>
                  <span className="font-data font-bold tabular-nums">{t.percentage}%</span>
                </div>
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div className={`${t.barClass} h-full rounded-full`} style={{ width: `${t.percentage}%` }} />
                </div>
                {t.hubsNote && (
                  <span className="text-[11px] text-on-surface-variant block mt-1">{t.hubsNote}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
