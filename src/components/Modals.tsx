import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Printer,
  QrCode,
  Truck,
  X,
} from 'lucide-react';
import {
  CurrencyCode,
  InventoryCategory,
  InventoryItem,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
} from '../types/atelier';
import { formatCurrency } from '../utils/formatters';

/* 1. Stock Adjustment Modal */
interface StockModalProps {
  item: InventoryItem | null;
  onClose: () => void;
  onSave: (itemId: string, newQty: number, reason: string) => void;
}

export const StockAdjustmentModal: React.FC<StockModalProps> = ({ item, onClose, onSave }) => {
  const [qty, setQty] = useState(0);
  const [reason, setReason] = useState('Tailoring Loom Batch Received');

  useEffect(() => {
    if (item) {
      setQty(item.stock);
    }
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stock-modal-title"
    >
      <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl p-6 shadow-2xl relative">
        <div className="flex items-center justify-between pb-3">
          <h3 id="stock-modal-title" className="font-display text-[20px] text-on-surface font-semibold">
            {item.name}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-[13px] font-data text-on-surface-variant mb-4">
          SKU: {item.sku} · Min Threshold: {item.threshold} pcs
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1.5">
              Current Physical Stock
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(0, prev - 5))}
                className="w-11 h-11 rounded-lg bg-surface-container-high text-on-surface font-bold text-base hover:bg-surface-container-highest"
              >
                -5
              </button>
              <input
                type="number"
                min={0}
                value={qty}
                onChange={(e) => setQty(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="flex-1 bg-surface-container-low border border-outline-variant/40 text-center font-data text-[20px] font-bold text-on-surface py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setQty((prev) => prev + 5)}
                className="w-11 h-11 rounded-lg bg-surface-container-high text-on-surface font-bold text-base hover:bg-surface-container-highest"
              >
                +5
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1.5">
              Adjustment Reason
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full bg-surface-container-low text-[14px] text-on-surface py-2.5 px-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option>Tailoring Loom Batch Received</option>
              <option>Gulshan Salon Display Allocation</option>
              <option>Customer Custom Fitting Adjustment</option>
              <option>Defective Embellishment Return</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-surface-container-high text-on-surface hover:bg-surface-container-highest"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(item.id, qty, reason)}
            className="flex-1 py-2.5 rounded-lg text-[12px] bg-primary text-on-primary font-semibold hover:bg-on-primary-container shadow-xs"
          >
            Commit Stock
          </button>
        </div>
      </div>
    </div>
  );
};

/* 2. Procure Fabric Modal */
interface ProcureModalProps {
  open: boolean;
  prefillItem: InventoryItem | null;
  currency: CurrencyCode;
  onClose: () => void;
  onSubmit: (fabricName: string, supplier: string, meters: number, costBdt: number) => void;
}

export const ProcureFabricModal: React.FC<ProcureModalProps> = ({
  open,
  prefillItem,
  currency,
  onClose,
  onSubmit,
}) => {
  const [fabricName, setFabricName] = useState('Pure 84-Count Muslin Jamdani');
  const [supplier, setSupplier] = useState('Demapara Handloom Guild, Narayanganj');
  const [meters, setMeters] = useState(120);
  const [costBdt, setCostBdt] = useState(180_000);

  useEffect(() => {
    if (prefillItem) {
      setFabricName(`${prefillItem.fabricOrigin} (${prefillItem.sku})`);
      setSupplier(
        prefillItem.fabricOrigin.includes('Istanbul')
          ? 'Bosphorus Modest Textiles, Istanbul'
          : prefillItem.fabricOrigin.includes('Varanasi')
          ? 'Banaras Zari & Silk Exports'
          : 'Demapara Handloom Guild, Narayanganj'
      );
      setMeters(100);
      setCostBdt(prefillItem.unitCost * 40);
    }
  }, [prefillItem, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3">
          <h3 className="font-display text-[20px] text-on-surface font-semibold">
            Procure Atelier Fabric Batch
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(fabricName, supplier, meters, costBdt);
          }}
          className="space-y-4 mt-2"
        >
          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
              Textile / Roll Specification
            </label>
            <input
              required
              value={fabricName}
              onChange={(e) => setFabricName(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[14px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
              Weaver / Supplier Partner
            </label>
            <input
              required
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[14px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Length (Meters)
              </label>
              <input
                type="number"
                min={10}
                value={meters}
                onChange={(e) => setMeters(Math.max(10, Number(e.target.value) || 0))}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg font-data text-[14px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Est. PO Cost (BDT)
              </label>
              <input
                type="number"
                min={1000}
                value={costBdt}
                onChange={(e) => setCostBdt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg font-data text-[14px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <p className="text-[12px] text-on-surface-variant">
            Converted PO commitment: {formatCurrency(costBdt, currency, { withSpace: true })}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-surface-container-high text-on-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-primary text-on-primary hover:bg-on-primary-container"
            >
              Issue Purchase Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* 3. Bulk Barcode Stock Scan Modal */
interface BulkScanModalProps {
  open: boolean;
  items: InventoryItem[];
  onClose: () => void;
  onScanIncrement: (sku: string, delta: number) => void;
}

export const BulkScanModal: React.FC<BulkScanModalProps> = ({
  open,
  items,
  onClose,
  onScanIncrement,
}) => {
  const [skuInput, setSkuInput] = useState('ZHR-HJ-118');
  const [scanLog, setScanLog] = useState<string[]>([]);

  if (!open) return null;

  const handleScan = (targetSku: string) => {
    const matched = items.find((i) => i.sku.toLowerCase() === targetSku.trim().toLowerCase());
    if (!matched) {
      setScanLog((prev) => [`Unrecognized barcode: ${targetSku}`, ...prev]);
      return;
    }
    onScanIncrement(matched.sku, 5);
    setScanLog((prev) => [`+5 pcs checked in · ${matched.sku} (${matched.name})`, ...prev]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary" />
            <h3 className="font-display text-[20px] text-on-surface font-semibold">
              Bulk Barcode Stock Scanner
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-[13px] text-on-surface-variant mb-4">
          Scan or tap an incoming Mirpur garment rack tag to increment warehouse inventory by 5 units.
        </p>

        <div className="flex gap-2 mb-4">
          <input
            value={skuInput}
            onChange={(e) => setSkuInput(e.target.value)}
            placeholder="Enter SKU e.g. ZHR-HJ-118"
            className="flex-1 bg-surface-container-low px-3 py-2 rounded-lg font-data text-[13px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="button"
            onClick={() => handleScan(skuInput)}
            className="px-4 py-2 bg-primary text-on-primary rounded-lg text-[12px] font-semibold hover:bg-on-primary-container"
          >
            Scan +5
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {items.slice(0, 5).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScan(item.sku)}
              className="px-2.5 py-1 rounded-md bg-surface-container-high hover:bg-surface-container-highest text-[11px] font-data text-on-surface transition-colors"
            >
              +5 {item.sku}
            </button>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-xl p-3 max-h-36 overflow-y-auto space-y-1.5">
          {scanLog.length === 0 ? (
            <p className="text-[12px] text-on-surface-variant">
              Waiting for incoming rack barcode scan...
            </p>
          ) : (
            scanLog.map((entry, idx) => (
              <div key={idx} className="text-[12px] font-data text-on-surface flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="truncate">{entry}</span>
              </div>
            ))
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-primary text-on-primary text-[12px] font-semibold"
          >
            Done Scanning
          </button>
        </div>
      </div>
    </div>
  );
};

/* 4. Order Detail & Status Advancement Modal */
interface OrderModalProps {
  order: OrderRecord | null;
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

const ORDER_STAGES: OrderStatus[] = ['Tailoring', 'In Embroidery', 'Dispatched', 'Delivered'];

export const OrderDetailModal: React.FC<OrderModalProps> = ({
  order,
  currency,
  onClose,
  onUpdateStatus,
}) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
          <div>
            <span className="text-[11px] font-data text-primary font-bold">
              {order.orderNumber} · {order.trackingId}
            </span>
            <h3 className="font-display text-[20px] text-on-surface font-semibold">
              {order.clientName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 py-4 text-[13px]">
          <div className="flex justify-between gap-4">
            <span className="text-on-surface-variant">Delivery Address</span>
            <span className="font-semibold text-on-surface text-right">
              {order.area}, {order.division}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-on-surface-variant">Client Contact</span>
            <span className="font-data text-on-surface">{order.clientPhone}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-on-surface-variant">Garments Ordered</span>
            <span className="font-medium text-on-surface text-right">{order.itemsSummary}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-on-surface-variant">Payment &amp; Courier</span>
            <span className="font-semibold text-on-surface">
              {order.paymentLabel} · {order.courier}
            </span>
          </div>
          <div className="flex justify-between gap-4 pt-2 border-t border-surface-container-high">
            <span className="text-on-surface-variant font-semibold">Order Total</span>
            <span className="font-data text-[16px] font-bold text-primary tabular-nums">
              {formatCurrency(order.amount, currency, { withSpace: true })}
            </span>
          </div>
        </div>

        <div>
          <span className="block text-[11px] uppercase font-bold text-on-surface-variant mb-2">
            Update Atelier Fulfillment Stage
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ORDER_STAGES.map((stage) => {
              const active = order.status === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() => onUpdateStatus(order.id, stage)}
                  className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5. New Order Modal */
interface NewOrderModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (order: Omit<OrderRecord, 'id' | 'orderNumber' | 'trackingId' | 'placedAt'>) => void;
}

export const NewOrderModal: React.FC<NewOrderModalProps> = ({ open, onClose, onCreate }) => {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+880 17');
  const [area, setArea] = useState('Gulshan-2, Rd 71');
  const [division, setDivision] = useState('Dhaka North');
  const [paymentType, setPaymentType] = useState<PaymentMethod>('bkash');
  const [courier, setCourier] = useState('Pathao Express');
  const [itemsSummary, setItemsSummary] = useState('1x Gulshan Rose Silk Chanderi Kurti (M)');
  const [amount, setAmount] = useState(6850);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3">
          <h3 className="font-display text-[20px] text-on-surface font-semibold">
            Log New Atelier Order
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onCreate({
              clientName: clientName.trim() || 'Amina Chowdhury',
              clientPhone,
              area,
              division,
              paymentType,
              paymentLabel:
                paymentType === 'bkash'
                  ? 'bKash Verified'
                  : paymentType === 'nagad'
                  ? 'Nagad Direct'
                  : 'COD (Confirmed)',
              courier,
              courierTone: courier.includes('RedX') ? 'secondary' : 'primary',
              amount,
              status: 'Tailoring',
              itemsSummary,
            });
            setClientName('');
          }}
          className="space-y-3.5 mt-2"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Client Name
              </label>
              <input
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Nafisa Sultana"
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Phone
              </label>
              <input
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg font-data text-[13px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Area / Street
              </label>
              <input
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                City / Division
              </label>
              <input
                required
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
              Couture Items
            </label>
            <input
              required
              value={itemsSummary}
              onChange={(e) => setItemsSummary(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Payment
              </label>
              <select
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value as PaymentMethod)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg text-[13px] text-on-surface"
              >
                <option value="bkash">bKash</option>
                <option value="nagad">Nagad</option>
                <option value="cod">COD</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Courier
              </label>
              <select
                value={courier}
                onChange={(e) => setCourier(e.target.value)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg text-[13px] text-on-surface"
              >
                <option>Pathao Express</option>
                <option>RedX Nationwide</option>
                <option>Steadfast Logistics</option>
                <option>Gulshan VIP Courier</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Amount (৳)
              </label>
              <input
                type="number"
                min={500}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg font-data text-[13px] text-on-surface"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-surface-container-high text-on-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-primary text-on-primary hover:bg-on-primary-container"
            >
              Confirm Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* 6. Add New SKU Modal */
interface AddSkuModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (skuData: Omit<InventoryItem, 'id' | 'lastUpdated' | 'status'>) => void;
}

export const AddSkuModal: React.FC<AddSkuModalProps> = ({ open, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('ZHR-KT-701');
  const [category, setCategory] = useState<InventoryCategory>('festive-kurtis');
  const [fabricOrigin, setFabricOrigin] = useState('Dhakai Muslin & Gold Resham');
  const [stock, setStock] = useState(32);
  const [threshold, setThreshold] = useState(15);
  const [unitCost, setUnitCost] = useState(2800);
  const [sellingPrice, setSellingPrice] = useState(7400);

  if (!open) return null;

  const categoryLabels: Record<InventoryCategory, string> = {
    'festive-kurtis': 'Festive Kurtis',
    'premium-hijabs': 'Premium Hijabs',
    'modest-coords': 'Modest Co-ords',
    abayas: 'Modest Abayas',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3">
          <h3 className="font-display text-[20px] text-on-surface font-semibold">
            Register New Couture SKU
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onAdd({
              name: name.trim() || 'Eid Katan Silk Zari Kurti',
              sku: sku.trim(),
              category,
              categoryLabel: categoryLabels[category],
              stock,
              threshold,
              maxCapacity: Math.max(stock + 20, 60),
              unitCost,
              sellingPrice,
              fabricOrigin,
              loomLocation: 'Mirpur Master Atelier',
              iconKey:
                category === 'premium-hijabs'
                  ? 'hijab'
                  : category === 'modest-coords'
                  ? 'coord'
                  : 'styler',
            });
            setName('');
          }}
          className="space-y-3.5 mt-2"
        >
          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
              Couture Piece Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Banani Ivory Silk Katan Kurti"
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                SKU Code
              </label>
              <input
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg font-data text-[13px] text-on-surface"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as InventoryCategory)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface"
              >
                <option value="festive-kurtis">Festive Kurtis</option>
                <option value="premium-hijabs">Premium Hijabs</option>
                <option value="modest-coords">Modest Co-ords</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
              Fabric Origin
            </label>
            <input
              required
              value={fabricOrigin}
              onChange={(e) => setFabricOrigin(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-[13px] text-on-surface"
            />
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Stock
              </label>
              <input
                type="number"
                min={0}
                value={stock}
                onChange={(e) => setStock(Number(e.target.value) || 0)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg font-data text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Min
              </label>
              <input
                type="number"
                min={1}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value) || 1)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg font-data text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Cost (৳)
              </label>
              <input
                type="number"
                min={100}
                value={unitCost}
                onChange={(e) => setUnitCost(Number(e.target.value) || 0)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg font-data text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-bold text-on-surface-variant mb-1">
                Price (৳)
              </label>
              <input
                type="number"
                min={100}
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value) || 0)}
                className="w-full bg-surface-container-low px-2.5 py-2 rounded-lg font-data text-[13px]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-surface-container-high text-on-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg text-[12px] font-semibold bg-primary text-on-primary"
            >
              Add to Catalog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* 7. Printable / Downloadable Document Preview Modal */
export interface ReportPreviewState {
  title: string;
  subtitle: string;
  filename: string;
  summaryRows: { label: string; value: string }[];
  notes: string;
}

interface ReportPreviewModalProps {
  report: ReportPreviewState | null;
  onClose: () => void;
  onDownloadHtml: (report: ReportPreviewState) => void;
}

export const ReportPreviewModal: React.FC<ReportPreviewModalProps> = ({
  report,
  onClose,
  onDownloadHtml,
}) => {
  if (!report) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest max-w-xl w-full rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
              Nuraya Atelier · Verified Document
            </span>
            <h3 className="font-display text-[22px] text-on-surface font-semibold">
              {report.title}
            </h3>
            <p className="text-[12.5px] text-on-surface-variant">{report.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-2.5">
          {report.summaryRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between py-2 border-b border-surface-container-high/70 text-[13px]"
            >
              <span className="text-on-surface-variant">{row.label}</span>
              <span className="font-data font-bold text-on-surface tabular-nums">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-surface-container-low text-[12px] text-on-surface-variant flex items-center gap-2">
          <Truck className="w-4 h-4 text-primary shrink-0" />
          <span>{report.notes}</span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 mt-5">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[12px] font-semibold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print View</span>
          </button>
          <button
            type="button"
            onClick={() => onDownloadHtml(report)}
            className="px-4 py-2 rounded-lg bg-primary hover:bg-on-primary-container text-on-primary text-[12px] font-semibold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Download Statement</span>
          </button>
        </div>
      </div>
    </div>
  );
};
