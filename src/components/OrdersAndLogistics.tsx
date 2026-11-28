import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  RefreshCw,
  Scissors,
  Sparkles,
  Truck,
} from 'lucide-react';
import { COURIER_HUBS } from '../data/atelierData';
import { CurrencyCode, OrderRecord } from '../types/atelier';
import { formatCurrency } from '../utils/formatters';

interface OrdersAndLogisticsProps {
  orders: OrderRecord[];
  currency: CurrencyCode;
  maxRows?: number;
  onSelectOrder: (order: OrderRecord) => void;
  onPrintManifest: () => void;
  onOpenNewOrder?: () => void;
  onQuickNotice: (msg: string) => void;
}

type OrderFilter = 'all' | 'bkash' | 'cod' | 'dispatched';

const ORDER_FILTERS: { id: OrderFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bkash', label: 'bKash Paid' },
  { id: 'cod', label: 'Cash on Delivery' },
  { id: 'dispatched', label: 'Dispatched' },
];

export const OrdersAndLogistics: React.FC<OrdersAndLogisticsProps> = ({
  orders,
  currency,
  maxRows,
  onSelectOrder,
  onPrintManifest,
  onOpenNewOrder,
  onQuickNotice,
}) => {
  const [filter, setFilter] = useState<OrderFilter>('all');
  const [pinging, setPinging] = useState(false);

  const filteredOrders = useMemo(() => {
    const list = orders.filter((ord) => {
      if (filter === 'all') return true;
      if (filter === 'bkash') return ord.paymentType === 'bkash';
      if (filter === 'cod') return ord.paymentType === 'cod';
      if (filter === 'dispatched') return ord.status === 'Dispatched';
      return true;
    });
    return maxRows && filter === 'all' ? list.slice(0, maxRows) : list;
  }, [orders, filter, maxRows]);

  const handleRecheckGateway = () => {
    setPinging(true);
    setTimeout(() => {
      setPinging(false);
      onQuickNotice('Courier live SLA verified. Pathao, RedX & Gulshan Concierge gateways clear.');
    }, 450);
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Live Logistics Board (2 cols) */}
      <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
            <div>
              <h2 className="font-display text-[20px] leading-snug text-on-surface font-semibold">
                Live Bangladesh Order &amp; Dispatch Feed
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                Real-time status synced with Pathao Express, RedX, and Steadfast.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenNewOrder && (
                <button
                  type="button"
                  onClick={onOpenNewOrder}
                  className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-[11px] font-semibold flex items-center gap-1 hover:bg-on-primary-container transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Order</span>
                </button>
              )}
              <div className="flex items-center gap-1 bg-surface-container-high p-1 rounded-xl">
                {ORDER_FILTERS.map((f) => {
                  const isActive = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={`px-3 py-1 text-[11px] rounded-lg transition-all whitespace-nowrap ${
                        isActive
                          ? 'font-bold bg-surface-container-lowest text-primary shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface font-medium'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-high text-on-surface-variant text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-3.5 font-semibold">Order # &amp; Client</th>
                  <th className="py-3 px-3.5 font-semibold">Destination</th>
                  <th className="py-3 px-3.5 font-semibold">Payment</th>
                  <th className="py-3 px-3.5 font-semibold">Courier</th>
                  <th className="py-3 px-3.5 font-semibold">Amount</th>
                  <th className="py-3 px-3.5 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high text-[13px] text-on-surface">
                {filteredOrders.map((ord) => (
                  <tr
                    key={ord.id}
                    onClick={() => onSelectOrder(ord)}
                    className="hover:bg-surface-container-low/70 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-3.5">
                      <div className="font-data text-[12.5px] font-bold text-on-surface">
                        {ord.orderNumber}
                      </div>
                      <span className="text-on-surface-variant text-[11.5px] block">
                        {ord.clientName}
                      </span>
                    </td>

                    <td className="py-3.5 px-3.5">
                      <div className="flex items-center gap-1 text-on-surface">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium whitespace-nowrap">{ord.area}</span>
                      </div>
                      <span className="text-[11px] text-on-surface-variant">{ord.division}</span>
                    </td>

                    <td className="py-3.5 px-3.5 whitespace-nowrap">
                      {ord.paymentType === 'bkash' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#e2136e]/10 text-[#e2136e]">
                          {ord.paymentLabel}
                        </span>
                      ) : ord.paymentType === 'nagad' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#f7941d]/12 text-[#b86300]">
                          {ord.paymentLabel}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-container-high text-on-surface-variant">
                          {ord.paymentLabel}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-3.5 whitespace-nowrap">
                      <span className="text-[12px] font-semibold text-on-surface">
                        {ord.courier}
                      </span>
                    </td>

                    <td className="py-3.5 px-3.5 font-data font-bold text-on-surface tabular-nums whitespace-nowrap">
                      {formatCurrency(ord.amount, currency, { withSpace: true })}
                    </td>

                    <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                      {ord.status === 'Dispatched' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-primary/10 text-primary font-bold">
                          <Truck className="w-3 h-3" /> Dispatched
                        </span>
                      ) : ord.status === 'In Embroidery' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-surface-container-high text-on-surface font-semibold">
                          <Sparkles className="w-3 h-3 text-primary" /> In Embroidery
                        </span>
                      ) : ord.status === 'Delivered' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-primary-container/25 text-on-primary-container font-bold">
                          <CheckCircle2 className="w-3 h-3" /> Delivered
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-surface-container-high text-on-surface-variant font-medium">
                          <Scissors className="w-3 h-3 text-secondary" /> Tailoring
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Manifest Helper */}
        <div className="pt-4 mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] text-on-surface-variant">
          <span>
            Active Batch #DH-04: 184 parcels scheduled for evening RedX &amp; Pathao Gulshan dispatch.
          </span>
          <button
            type="button"
            onClick={onPrintManifest}
            className="text-primary font-bold hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            Print Shipping Manifest
          </button>
        </div>
      </div>

      {/* Logistics Routing & Hub SLA Widget */}
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-3">
            <h2 className="font-display text-[20px] leading-snug text-on-surface font-semibold">
              Courier Hub Health
            </h2>
            <Truck className="w-5 h-5 text-primary" />
          </div>
          <p className="text-[13px] text-on-surface-variant mb-5">
            Dhaka Same-day and Divisional Delivery SLAs during Ramadan peak load.
          </p>

          <div className="space-y-3.5">
            {COURIER_HUBS.map((hub) => (
              <div key={hub.id} className="p-3 bg-surface-container-low rounded-xl">
                <div className="flex items-center justify-between mb-1.5 gap-2">
                  <span className="text-[12.5px] font-bold text-on-surface truncate">
                    {hub.name}
                  </span>
                  <span className="font-data text-[11px] text-primary font-bold tabular-nums whitespace-nowrap">
                    {hub.onTimeRate}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12px] text-on-surface-variant gap-2">
                  <span>{hub.avgTransit}</span>
                  <span className={hub.highlightCoverage ? 'text-primary font-semibold' : ''}>
                    {hub.coverageNote}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 p-3.5 rounded-xl bg-surface-container-high/60 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase font-bold text-on-surface-variant">
                COD Float with Couriers
              </span>
              <span className="font-data text-[13px] font-bold text-on-surface tabular-nums">
                {formatCurrency(482_400, currency, { withSpace: true })}
              </span>
            </div>
            <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: '78%' }} />
            </div>
            <span className="text-[12px] text-on-surface-variant flex items-center justify-end gap-1">
              <Clock className="w-3 h-3" /> Settlement schedule: Tomorrow 11:00 AM
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRecheckGateway}
          disabled={pinging}
          className="w-full mt-4 py-2 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-lg text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 disabled:opacity-70"
        >
          <RefreshCw className={`w-4 h-4 text-primary ${pinging ? 'animate-spin' : ''}`} />
          <span>{pinging ? 'Checking Gateways...' : 'Recheck Courier Gateway'}</span>
        </button>
      </div>
    </section>
  );
};
