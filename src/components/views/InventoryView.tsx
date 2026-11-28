import React from 'react';
import { Package, Truck } from 'lucide-react';
import { CurrencyCode, FabricProcurement, InventoryItem } from '../../types/atelier';
import { formatCurrency } from '../../utils/formatters';
import { InventoryMatrix } from '../InventoryMatrix';

interface InventoryViewProps {
  items: InventoryItem[];
  procurements: FabricProcurement[];
  currency: CurrencyCode;
  onOpenStockModal: (item: InventoryItem) => void;
  onOpenProcureModal: (prefillItem?: InventoryItem) => void;
  onOpenBulkScan: () => void;
  onOpenAddSku: () => void;
  onQuickNotice: (msg: string) => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({
  items,
  procurements,
  currency,
  onOpenStockModal,
  onOpenProcureModal,
  onOpenBulkScan,
  onOpenAddSku,
  onQuickNotice,
}) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-primary font-bold">
            Atelier Stock · Gulshan Salon &amp; Mirpur Looms
          </span>
          <h1 className="font-display text-[32px] leading-tight text-on-surface font-semibold tracking-tight mt-1">
            Kurti, Hijab &amp; Co-ord SKU Catalog
          </h1>
          <p className="text-[15px] text-on-surface-variant mt-1">
            Manage physical boutique quantities, set replenishment alerts, and issue textile purchase
            orders.
          </p>
        </div>
      </div>

      <InventoryMatrix
        items={items}
        currency={currency}
        onOpenStockModal={onOpenStockModal}
        onOpenProcureModal={onOpenProcureModal}
        onOpenBulkScan={onOpenBulkScan}
        onOpenAddSku={onOpenAddSku}
        onQuickNotice={onQuickNotice}
      />

      {/* Active Fabric Procurement Pipeline */}
      <section className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-primary" />
            <h2 className="font-display text-[20px] text-on-surface font-semibold">
              Active Textile &amp; Loom Purchase Orders
            </h2>
          </div>
          <span className="text-[12px] font-data text-primary font-semibold">
            {procurements.length} Active POs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {procurements.map((po) => (
            <div
              key={po.id}
              className="p-4 rounded-xl bg-surface-container-low flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-on-surface">{po.fabricName}</h3>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">{po.supplier}</p>
                  <p className="text-[11.5px] font-data text-primary mt-1.5 tabular-nums">
                    {po.quantityMeters} meters ·{' '}
                    {formatCurrency(po.estimatedCostBdt, currency, { withSpace: true })}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block px-2 py-0.5 rounded bg-surface-container-high text-[11px] font-semibold text-on-surface">
                  {po.status}
                </span>
                <span className="block text-[11px] text-on-surface-variant mt-1">{po.eta}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
