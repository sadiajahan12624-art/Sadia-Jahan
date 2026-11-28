export type NavSection =
  | 'overview'
  | 'revenue-and-financials'
  | 'orders-and-delivery'
  | 'kurti-and-hijab-inventory'
  | 'customer-analytics'
  | 'marketing-and-reports';

export type CurrencyCode = 'BDT' | 'USD';

export type TimeframeKey = 'daily' | 'weekly' | 'monthly' | 'eid';

export type MetricKey = 'gross' | 'net' | 'expenses' | 'profit';

export type InventoryCategory =
  | 'festive-kurtis'
  | 'premium-hijabs'
  | 'modest-coords'
  | 'abayas';

export type StockStatus = 'normal' | 'low' | 'surge';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: InventoryCategory;
  categoryLabel: string;
  stock: number;
  threshold: number;
  maxCapacity: number;
  unitCost: number;
  sellingPrice: number;
  status: StockStatus;
  fabricOrigin: string;
  loomLocation: string;
  iconKey: 'styler' | 'hijab' | 'tunic' | 'palette' | 'coord';
  lastUpdated: string;
}

export type OrderStatus =
  | 'Dispatched'
  | 'In Embroidery'
  | 'Tailoring'
  | 'Delivered';

export type PaymentMethod = 'bkash' | 'nagad' | 'cod';

export interface OrderRecord {
  id: string;
  orderNumber: string;
  clientName: string;
  clientPhone: string;
  area: string;
  division: string;
  paymentType: PaymentMethod;
  paymentLabel: string;
  courier: string;
  courierTone: 'primary' | 'secondary' | 'neutral';
  trackingId: string;
  amount: number;
  status: OrderStatus;
  itemsSummary: string;
  placedAt: string;
}

export interface ChartPoint {
  label: string;
  shortLabel: string;
  valueBdt: number;
  highlighted?: 'current' | 'projected';
}

export interface ChartSeries {
  points: ChartPoint[];
  stroke: string;
  gradientStart: string;
  insightHtml: string;
  yMax: number;
}

export interface RevenueLineShare {
  id: string;
  name: string;
  percentage: number;
  amountBdt: number;
  color: string;
  barClass: string;
  skuCount: number;
}

export interface CourierHub {
  id: string;
  name: string;
  onTimeRate: string;
  avgTransit: string;
  coverageNote: string;
  highlightCoverage: boolean;
  activeParcels: number;
}

export interface MarketingChannel {
  id: string;
  name: string;
  roas: string;
  spendBdt: number;
  attributedBdt: number;
  progressPct: number;
  barClass: string;
  textClass: string;
  note?: string;
}

export interface TerritoryShare {
  id: string;
  name: string;
  percentage: number;
  amountBdt: number;
  hubsNote?: string;
  barClass: string;
}

export interface VipClient {
  id: string;
  name: string;
  tier: 'Royale Noir' | 'Gold Privilège' | 'Atelier Member';
  city: string;
  ltvBdt: number;
  ordersCount: number;
  favoriteLine: string;
  lastOrderDate: string;
  fittingNote: string;
}

export interface FinancialLedgerEntry {
  id: string;
  date: string;
  reference: string;
  description: string;
  channel: 'Gulshan Salon' | 'bKash Merchant' | 'Nagad Direct' | 'Courier COD' | 'Supplier PO';
  type: 'Credit' | 'Debit';
  vatBdt: number;
  amountBdt: number;
}

export interface FabricProcurement {
  id: string;
  fabricName: string;
  supplier: string;
  quantityMeters: number;
  estimatedCostBdt: number;
  eta: string;
  status: 'Dispatched' | 'In Loom' | 'Customs Clear';
}
