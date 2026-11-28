import React, { useMemo } from 'react';
import { CheckCircle2, PackageCheck, Plus, Scissors, Truck } from 'lucide-react';
import { CurrencyCode, OrderRecord } from '../../types/atelier';
import { formatCurrency } from '../../utils/formatters';
import { OrdersAndLogistics } from '../OrdersAndLogistics';

interface OrdersViewProps {
  orders: OrderRecord[];
  currency: CurrencyCode;
  onSelectOrder: (order: OrderRecord) => void;
  onPrintManifest: () => void;
  onOpenNewOrder: () => void;
  onQuickNotice: (msg: string) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  currency,
  onSelectOrder,
  onPrintManifest,
  onOpenNewOrder,
  onQuickNotice,
}) => {
  const stats = useMemo(() => {
    const dispatched = orders.filter((o) => o.status === 'Dispatched').length;
    const tailoring = orders.filter(
      (o) => o.status === 'Tailoring' || o.status === 'In Embroidery'
    ).length;
    const delivered = orders.filter((o) => o.status === 'Delivered').length;
    const codTotal = orders
      .filter((o) => o.paymentType === 'cod')
      .reduce((acc, o) => acc + o.amount, 0);
    return { dispatched, tailoring, delivered, codTotal };
  }, [orders]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-primary font-bold">
            Dispatch Operations · Pathao, RedX &amp; Steadfast
          </span>
          <h1 className="font-display text-[32px] leading-tight text-on-surface font-semibold tracking-tight mt-1">
            Orders &amp; Bangladesh Delivery Board
          </h1>
          <p className="text-[15px] text-on-surface-variant mt-1">
            Click any order row to inspect client measurements, courier tracking ID, or advance its
            tailoring stage.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewOrder}
          className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-on-primary-container transition-colors flex items-center gap-2 self-start md:self-auto shadow-xs whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Log New Atelier Order</span>
        </button>
      </div>

      {/* Stage Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium">
              In Tailoring / Embroidery
            </span>
            <div className="font-display text-[28px] font-semibold text-on-surface mt-1 tabular-nums">
              {stats.tailoring}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary">
            <Scissors className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium">
              In Courier Transit
            </span>
            <div className="font-display text-[28px] font-semibold text-on-surface mt-1 tabular-nums">
              {stats.dispatched}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
            <Truck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium">
              Delivered Today
            </span>
            <div className="font-display text-[28px] font-semibold text-on-surface mt-1 tabular-nums">
              {stats.delivered}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium">
              Visible COD Value
            </span>
            <div className="font-display text-[26px] font-semibold text-on-surface mt-1 tabular-nums">
              {formatCurrency(stats.codTotal, currency, { withSpace: true })}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
            <PackageCheck className="w-5 h-5" />
          </div>
        </div>
      </section>

      <OrdersAndLogistics
        orders={orders}
        currency={currency}
        onSelectOrder={onSelectOrder}
        onPrintManifest={onPrintManifest}
        onOpenNewOrder={onOpenNewOrder}
        onQuickNotice={onQuickNotice}
      />
    </div>
  );
};
