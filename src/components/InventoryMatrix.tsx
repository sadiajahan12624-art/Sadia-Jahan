import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Layers,
  Package,
  Palette,
  Plus,
  QrCode,
  RefreshCw,
  Search,
  Shirt,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Truck,
} from 'lucide-react';
import { CurrencyCode, InventoryCategory, InventoryItem } from '../types/atelier';
import { calculateGrossMargin, downloadCsvFile, formatCurrency } from '../utils/formatters';

interface InventoryMatrixProps {
  items: InventoryItem[];
  currency: CurrencyCode;
  maxRows?: number;
  onOpenStockModal: (item: InventoryItem) => void;
  onOpenProcureModal: (prefillItem?: InventoryItem) => void;
  onOpenBulkScan: () => void;
  onOpenAddSku?: () => void;
  onQuickNotice: (msg: string) => void;
  onViewAllClick?: () => void;
}

type CategoryFilter = 'all' | InventoryCategory | 'low-stock';

const CATEGORY_TABS: { id: CategoryFilter; label: string; isAlert?: boolean }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'festive-kurtis', label: 'Festive Kurtis' },
  { id: 'premium-hijabs', label: 'Premium Hijabs' },
  { id: 'modest-coords', label: 'Modest Co-ords' },
  { id: 'low-stock', label: 'Alerts Only', isAlert: true },
];

function ItemIcon({ iconKey }: { iconKey: InventoryItem['iconKey'] }) {
  switch (iconKey) {
    case 'styler':
      return <Shirt className="w-5 h-5 text-primary" />;
    case 'hijab':
      return <Sparkles className="w-5 h-5 text-primary-container" />;
    case 'tunic':
      return <Layers className="w-5 h-5 text-secondary" />;
    case 'palette':
      return <Palette className="w-5 h-5 text-primary" />;
    case 'coord':
      return <Package className="w-5 h-5 text-secondary" />;
  }
}

export const InventoryMatrix: React.FC<InventoryMatrixProps> = ({
  items,
  currency,
  maxRows,
  onOpenStockModal,
  onOpenProcureModal,
  onOpenBulkScan,
  onOpenAddSku,
  onQuickNotice,
  onViewAllClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const lowStockCount = useMemo(
    () => items.filter((item) => item.stock <= item.threshold || item.status === 'low').length,
    [items]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = items.filter((item) => {
      const matchesCategory =
        categoryFilter === 'all'
          ? true
          : categoryFilter === 'low-stock'
          ? item.stock <= item.threshold || item.status === 'low'
          : item.category === categoryFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.fabricOrigin.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
    return maxRows && !q && categoryFilter === 'all' ? list.slice(0, maxRows) : list;
  }, [items, searchQuery, categoryFilter, maxRows]);

  const handleDownloadCsv = () => {
    downloadCsvFile(
      'Nuraya_Atelier_Stock_Sheet.csv',
      ['SKU', 'Couture Piece', 'Category', 'In Stock', 'Min Threshold', 'Unit Cost (BDT)', 'Selling Price (BDT)', 'Gross Margin', 'Origin', 'Status'],
      items.map((i) => [
        i.sku,
        i.name,
        i.categoryLabel,
        i.stock,
        i.threshold,
        i.unitCost,
        i.sellingPrice,
        calculateGrossMargin(i.unitCost, i.sellingPrice),
        i.fabricOrigin,
        i.stock <= i.threshold ? 'Low Stock' : i.status === 'surge' ? 'Pre-order Surging' : 'In Stock',
      ])
    );
    onQuickNotice(`Exported ${items.length} SKU records to Nuraya_Atelier_Stock_Sheet.csv`);
  };

  return (
    <section
      id="inventory-matrix"
      className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-display text-[24px] leading-snug text-on-surface font-semibold">
              Couture Inventory &amp; Fabric Replenishment
            </h2>
            {lowStockCount > 0 && (
              <button
                type="button"
                onClick={() => setCategoryFilter('low-stock')}
                className="bg-error-container text-on-error-container text-[11px] px-2.5 py-0.5 rounded-md font-bold hover:opacity-90 transition-opacity"
              >
                {lowStockCount} Low Stock {lowStockCount === 1 ? 'Alert' : 'Alerts'}
              </button>
            )}
          </div>
          <p className="text-[13px] text-on-surface-variant mt-1">
            Live tracking across Gulshan-2 showroom rack and Mirpur master tailoring ateliers.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {onOpenAddSku && (
            <button
              type="button"
              onClick={onOpenAddSku}
              className="px-4 py-2 bg-surface-container-high text-on-surface hover:bg-surface-container-highest rounded-lg text-[12px] font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Plus className="w-4 h-4 text-primary" />
              <span>Add SKU</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenProcureModal()}
            className="px-4 py-2 bg-surface-container-high text-on-surface hover:bg-surface-container-highest rounded-lg text-[12px] font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <ShoppingCart className="w-4 h-4 text-primary" />
            <span>Procure Fabric</span>
          </button>
          <button
            type="button"
            onClick={onOpenBulkScan}
            className="px-4 py-2 bg-primary text-on-primary hover:bg-on-primary-container rounded-lg text-[12px] font-semibold transition-colors flex items-center gap-1.5 shadow-xs whitespace-nowrap"
          >
            <QrCode className="w-4 h-4" />
            <span>Bulk Stock Scan</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Kurti SKU, Jamdani, Hijab..."
            aria-label="Search inventory SKUs"
            className="w-full bg-surface-container-low pl-10 pr-4 py-2 rounded-lg text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const isActive = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-[11px] transition-all whitespace-nowrap flex items-center gap-1 ${
                  isActive
                    ? tab.isAlert
                      ? 'bg-error text-on-error font-bold'
                      : 'bg-primary text-on-primary font-bold'
                    : tab.isAlert
                    ? 'text-error bg-error-container/45 hover:bg-error-container hover:text-on-error-container font-semibold'
                    : 'text-on-surface-variant bg-surface-container-high hover:text-on-surface font-medium'
                }`}
              >
                {tab.isAlert && <AlertTriangle className="w-3 h-3" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-high text-on-surface-variant text-[11px] uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4 font-semibold">Couture Piece &amp; SKU</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th className="py-3 px-4 font-semibold text-center">In Stock / Threshold</th>
              <th className="py-3 px-4 font-semibold">Unit Cost</th>
              <th className="py-3 px-4 font-semibold">Selling Price</th>
              <th className="py-3 px-4 font-semibold text-center">Gross Margin</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-high text-[13px] text-on-surface">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-on-surface-variant">
                  No couture pieces match your current filter.{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                    }}
                    className="text-primary font-semibold hover:underline ml-1"
                  >
                    Reset filters
                  </button>
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => {
                const isLow = item.stock <= item.threshold || item.status === 'low';
                const isSurge = !isLow && item.status === 'surge';
                const fillPct = Math.min(100, Math.round((item.stock / item.maxCapacity) * 100));

                return (
                  <tr key={item.id} className="hover:bg-surface-container-low/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-container-high shrink-0 flex items-center justify-center">
                          <ItemIcon iconKey={item.iconKey} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[14px] font-semibold text-on-surface block">
                            {item.name}
                          </span>
                          <span className="font-data text-[11px] text-primary">
                            SKU: {item.sku} · {item.fabricOrigin}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-on-surface-variant whitespace-nowrap">
                      {item.categoryLabel}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <div
                        className={`font-data font-bold tabular-nums ${
                          isLow ? 'text-error' : 'text-on-surface'
                        }`}
                      >
                        {item.stock}{' '}
                        <span className="font-normal text-on-surface-variant">
                          / {item.threshold} min
                        </span>
                      </div>
                      <div className="w-20 mx-auto bg-surface-container-high h-1 rounded-full mt-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isLow ? 'bg-error' : 'bg-primary'}`}
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-data text-on-surface tabular-nums whitespace-nowrap">
                      {formatCurrency(item.unitCost, currency, { withSpace: true })}
                    </td>

                    <td className="py-3.5 px-4 font-data font-semibold text-on-surface tabular-nums whitespace-nowrap">
                      {formatCurrency(item.sellingPrice, currency, { withSpace: true })}
                    </td>

                    <td className="py-3.5 px-4 text-center font-data font-bold text-primary tabular-nums">
                      {calculateGrossMargin(item.unitCost, item.sellingPrice)}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {isLow ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] bg-error-container text-on-error-container font-semibold">
                          Low Stock · Alert
                        </span>
                      ) : isSurge ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] bg-secondary-fixed text-on-secondary-fixed font-semibold">
                          Pre-order Surging
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] bg-surface-container-high text-on-surface font-semibold">
                          In Stock
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onOpenStockModal(item)}
                          title="Adjust Quantity"
                          aria-label={`Adjust quantity for ${item.name}`}
                          className="p-1.5 rounded-md hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          <SlidersHorizontal className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenProcureModal(item)}
                          title={isLow ? 'Fast-track Replenishment' : 'Reorder Raw Fabric'}
                          aria-label={`Reorder fabric for ${item.name}`}
                          className="p-1.5 rounded-md hover:bg-surface-container-high text-primary transition-colors"
                        >
                          {isLow ? (
                            <Truck className="w-4 h-4" />
                          ) : (
                            <RefreshCw className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Note */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] bg-surface-container-low px-4 py-2.5 rounded-lg text-on-surface-variant">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-primary shrink-0" />
          <span>
            Showing {filteredItems.length} of {items.length} curated couture SKUs across Gulshan &amp; Mirpur nodes.
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          {onViewAllClick && (
            <button
              type="button"
              onClick={onViewAllClick}
              className="text-on-surface font-semibold hover:text-primary transition-colors"
            >
              Full Catalog
            </button>
          )}
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="text-primary font-bold hover:underline"
          >
            Download Stock Sheet
          </button>
        </div>
      </div>
    </section>
  );
};
