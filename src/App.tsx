import React, { useMemo, useRef, useState } from 'react';
import { Activity, CheckCircle2, Truck } from 'lucide-react';
import { ComplianceReportPanel } from './components/ComplianceReportPanel';
import { FiscalTrajectoryChart } from './components/FiscalTrajectoryChart';
import { Header } from './components/Header';
import { InventoryMatrix } from './components/InventoryMatrix';
import { KpiCards } from './components/KpiCards';
import { MarketingTerritoryLoyalty } from './components/MarketingTerritoryLoyalty';
import {
  AddSkuModal,
  BulkScanModal,
  NewOrderModal,
  OrderDetailModal,
  ProcureFabricModal,
  ReportPreviewModal,
  ReportPreviewState,
  StockAdjustmentModal,
} from './components/Modals';
import { OrdersAndLogistics } from './components/OrdersAndLogistics';
import { RevenueByLineCard } from './components/RevenueByLineCard';
import { Sidebar } from './components/Sidebar';
import { CustomersView } from './components/views/CustomersView';
import { InventoryView } from './components/views/InventoryView';
import { MarketingView } from './components/views/MarketingView';
import { OrdersView } from './components/views/OrdersView';
import { RevenueView } from './components/views/RevenueView';
import {
  CAMPAIGN_SEASONS,
  INITIAL_INVENTORY,
  INITIAL_ORDERS,
  INITIAL_PROCUREMENTS,
} from './data/atelierData';
import {
  CurrencyCode,
  FabricProcurement,
  InventoryItem,
  NavSection,
  OrderRecord,
  OrderStatus,
} from './types/atelier';
import { downloadCsvFile, downloadHtmlReport, formatCurrency } from './utils/formatters';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [currency, setCurrency] = useState<CurrencyCode>('BDT');
  const [selectedSeason, setSelectedSeason] = useState<string>(CAMPAIGN_SEASONS[0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [procurements, setProcurements] = useState<FabricProcurement[]>(INITIAL_PROCUREMENTS);

  // Modal states
  const [editingStockItem, setEditingStockItem] = useState<InventoryItem | null>(null);
  const [procureModalState, setProcureModalState] = useState<{
    open: boolean;
    item: InventoryItem | null;
  }>({ open: false, item: null });
  const [bulkScanOpen, setBulkScanOpen] = useState(false);
  const [addSkuOpen, setAddSkuOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [newOrderOpen, setNewOrderOpen] = useState(false);
  const [reportPreview, setReportPreview] = useState<ReportPreviewState | null>(null);

  // Toast notification state
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showNotice = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  };

  // Derived metrics synced with live state
  const lowStockItems = useMemo(
    () => inventory.filter((item) => item.stock <= item.threshold || item.status === 'low'),
    [inventory]
  );

  const pendingOrders = useMemo(
    () => orders.filter((ord) => ord.status === 'Tailoring' || ord.status === 'In Embroidery'),
    [orders]
  );

  const extraOrdersRevenue = useMemo(
    () =>
      orders
        .slice(INITIAL_ORDERS.length)
        .reduce((sum, ord) => sum + ord.amount, 0),
    [orders]
  );

  const grossRevenueBdt = 4_850_200 + extraOrdersRevenue;
  const expensesBdt = 2_929_750;
  const netProfitBdt = 1_920_450 + Math.round(extraOrdersRevenue * 0.4);
  const activeOrdersCount = 1_428 + (orders.length - INITIAL_ORDERS.length);

  // Handlers
  const handleSaveStock = (itemId: string, newQty: number, reason: string) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextStatus =
          newQty <= item.threshold
            ? 'low'
            : item.status === 'surge'
            ? 'surge'
            : 'normal';
        return {
          ...item,
          stock: newQty,
          status: nextStatus,
          lastUpdated: 'Just now',
        };
      })
    );
    setEditingStockItem(null);
    showNotice(`Physical stock updated (${reason}) & synced with ERP.`);
  };

  const handleBulkScanIncrement = (sku: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.sku.toLowerCase() !== sku.toLowerCase()) return item;
        const nextStock = item.stock + delta;
        return {
          ...item,
          stock: nextStock,
          status: nextStock <= item.threshold ? 'low' : 'normal',
          lastUpdated: 'Scanned just now',
        };
      })
    );
  };

  const handleSubmitProcurement = (
    fabricName: string,
    supplier: string,
    meters: number,
    costBdt: number
  ) => {
    const newPo: FabricProcurement = {
      id: `po-${Date.now()}`,
      fabricName,
      supplier,
      quantityMeters: meters,
      estimatedCostBdt: costBdt,
      eta: 'Scheduled — 4 days',
      status: 'In Loom',
    };
    setProcurements((prev) => [newPo, ...prev]);
    setProcureModalState({ open: false, item: null });
    showNotice(`Purchase order issued for ${fabricName} (${meters}m).`);
  };

  const handleAddSku = (skuData: Omit<InventoryItem, 'id' | 'lastUpdated' | 'status'>) => {
    const newItem: InventoryItem = {
      ...skuData,
      id: `sku-${Date.now()}`,
      status: skuData.stock <= skuData.threshold ? 'low' : 'normal',
      lastUpdated: 'Added just now',
    };
    setInventory((prev) => [newItem, ...prev]);
    setAddSkuOpen(false);
    showNotice(`Registered ${newItem.name} (${newItem.sku}) in boutique catalog.`);
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: nextStatus } : ord))
    );
    setSelectedOrder((prev) => (prev && prev.id === orderId ? { ...prev, status: nextStatus } : prev));
    showNotice(`Order status updated to ${nextStatus}.`);
  };

  const handleCreateOrder = (
    orderData: Omit<OrderRecord, 'id' | 'orderNumber' | 'trackingId' | 'placedAt'>
  ) => {
    const nextNum = 8498 + (orders.length - INITIAL_ORDERS.length);
    const created: OrderRecord = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `#ZH-${nextNum}`,
      trackingId: `NR-${nextNum}-BD`,
      placedAt: 'Just now',
    };
    setOrders((prev) => [created, ...prev]);
    setNewOrderOpen(false);
    showNotice(`Logged order ${created.orderNumber} for ${created.clientName}.`);
  };

  // Export & Report Handlers
  const handleDownloadSalesCsv = () => {
    downloadCsvFile(
      'Zahra_Sales_Log_Apr_2025.csv',
      ['Order #', 'Client', 'Area', 'Division', 'Payment', 'Courier', 'Amount (BDT)', 'Status'],
      orders.map((o) => [
        o.orderNumber,
        o.clientName,
        o.area,
        o.division,
        o.paymentLabel,
        o.courier,
        o.amount,
        o.status,
      ])
    );
    showNotice('Downloaded Excel/CSV sales log: Zahra_Sales_Log_Apr_2025.csv');
  };

  const handleOpenMonthlyPdf = () => {
    setReportPreview({
      title: 'Monthly Executive Financial Ledger',
      subtitle: `${selectedSeason} · Gulshan-2 Flagship & Digital Atelier`,
      filename: 'PDF_Statement_Zahra_Atelier.html',
      summaryRows: [
        {
          label: 'Total Gross Revenue',
          value: formatCurrency(grossRevenueBdt, currency, { withSpace: true }),
        },
        {
          label: 'Net Realization (Post Gateway Fees)',
          value: formatCurrency(4_120_000, currency, { withSpace: true }),
        },
        {
          label: 'Total Operational Expenses',
          value: formatCurrency(expensesBdt, currency, { withSpace: true }),
        },
        {
          label: 'Net Atelier Profit (39.6% Margin)',
          value: formatCurrency(netProfitBdt, currency, { withSpace: true }),
        },
        {
          label: 'Courier COD Float Pending Settlement',
          value: formatCurrency(482_400, currency, { withSpace: true }),
        },
      ],
      notes: 'Verified by ERP Dhaka Node · TIN 4892-0941-00 · Prepared for Sadia Jahan.',
    });
  };

  const handleOpenVatPack = () => {
    const vatCollected = Math.round(grossRevenueBdt * 0.075);
    setReportPreview({
      title: 'NBR Mushak 9.1 Boutique VAT Pack',
      subtitle: 'National Board of Revenue · 7.5% Boutique Apparel Statutory Filing',
      filename: 'NBR_VAT_Mushak_9_1_ZahraAtelier.html',
      summaryRows: [
        { label: 'Taxpayer Identification (TIN)', value: '4892-0941-00' },
        { label: 'Business Identification (BIN)', value: '001948291-0101' },
        {
          label: 'Taxable Couture Turnover',
          value: formatCurrency(grossRevenueBdt, currency, { withSpace: true }),
        },
        {
          label: 'Output VAT @ 7.5% (Gazette S.R.O)',
          value: formatCurrency(vatCollected, currency, { withSpace: true }),
        },
        {
          label: 'Input Textile Import Rebate',
          value: formatCurrency(105_000, currency, { withSpace: true }),
        },
      ],
      notes: 'Compliant with Bangladesh Value Added Tax and Supplementary Duty Act.',
    });
  };

  const handlePrintManifest = () => {
    setReportPreview({
      title: 'Batch #DH-04 Courier Shipping Manifest',
      subtitle: 'Pathao Express · RedX Nationwide · Gulshan Concierge Car',
      filename: 'Nuraya_Shipping_Manifest_DH04.html',
      summaryRows: orders.map((o) => ({
        label: `${o.orderNumber} · ${o.clientName} (${o.area})`,
        value: `${o.courier} · ${formatCurrency(o.amount, currency, { withSpace: true })}`,
      })),
      notes: '184 active parcels queued for Gulshan-2 hub handover at 5:30 PM.',
    });
  };

  const handleDownloadPreviewHtml = (report: ReportPreviewState) => {
    const rowsHtml = report.summaryRows
      .map(
        (r) =>
          `<tr><td>${r.label}</td><td class="num"><strong>${r.value}</strong></td></tr>`
      )
      .join('');

    downloadHtmlReport(
      report.filename,
      report.title,
      `<h1>${report.title}</h1>
       <div class="meta">${report.subtitle}</div>
       <table><thead><tr><th>Line Item</th><th class="num">Value</th></tr></thead><tbody>${rowsHtml}</tbody></table>
       <div class="footer">${report.notes}</div>`
    );
    showNotice(`Compiled & downloaded ${report.filename}`);
    setReportPreview(null);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        lowStockCount={lowStockItems.length}
        dispatchRate="98.4%"
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-72">
        <Header
          currency={currency}
          onToggleCurrency={() =>
            setCurrency((prev) => (prev === 'BDT' ? 'USD' : 'BDT'))
          }
          selectedSeason={selectedSeason}
          onSelectSeason={(s) => {
            setSelectedSeason(s);
            showNotice(`Collection cycle switched to ${s}`);
          }}
          lowStockItems={lowStockItems}
          pendingOrders={pendingOrders}
          onNavigate={setActiveSection}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="w-full pt-20 px-4 sm:px-8 bg-surface">
          <div className="flex flex-col w-full pb-16 space-y-8">
            {activeSection === 'overview' && (
              <>
                {/* Atelier Top Headline & Time Anchor */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5 text-[11px]">
                      <span className="uppercase tracking-widest text-primary font-bold">
                        Executive Suite · Operations &amp; Fiscal Board
                      </span>
                      <span aria-hidden="true" className="text-outline-variant">
                        ·
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        Q2 · Eid-ul-Fitr Readiness
                      </span>
                    </div>
                    <h1 className="font-display text-[28px] sm:text-[32px] leading-tight text-on-surface font-semibold tracking-tight">
                      Atelier Financial &amp; Inventory Intelligence
                    </h1>
                    <p className="text-[15px] text-on-surface-variant max-w-2xl mt-1">
                      Live synchronisation across Gulshan Flagship Suite, Mirpur Artisanal
                      Embroidery Looms, and nationwide courier partners.
                    </p>
                  </div>

                  {/* Operational Sync Status */}
                  <div className="flex items-center gap-3 self-start md:self-auto bg-surface-container-lowest px-4 py-2.5 rounded-xl shadow-sm shrink-0">
                    <div className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-primary" />
                      <span className="text-[11px] uppercase text-on-surface font-bold whitespace-nowrap">
                        Looms: Mirpur Active
                      </span>
                    </div>
                    <span className="text-outline-variant font-light">|</span>
                    <div className="flex items-center gap-1.5 text-on-surface-variant">
                      <Truck className="w-4 h-4 text-primary" />
                      <span className="font-data text-[12px] font-medium text-on-surface whitespace-nowrap">
                        Pathao / RedX Direct
                      </span>
                    </div>
                  </div>
                </div>

                {/* 1. Primary KPI Cards */}
                <KpiCards
                  currency={currency}
                  grossRevenueBdt={grossRevenueBdt}
                  netProfitBdt={netProfitBdt}
                  expensesBdt={expensesBdt}
                  activeOrdersCount={activeOrdersCount}
                  onTimeRate={94.2}
                />

                {/* 2. Interactive Fiscal Trajectory & Revenue by Line */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <FiscalTrajectoryChart currency={currency} />
                  <RevenueByLineCard
                    currency={currency}
                    onInspectInventory={() => {
                      const el = document.getElementById('inventory-matrix');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  />
                </section>

                {/* 3. Couture Inventory & Stock Alert Matrix */}
                <InventoryMatrix
                  items={inventory}
                  currency={currency}
                  maxRows={5}
                  onOpenStockModal={(item) => setEditingStockItem(item)}
                  onOpenProcureModal={(item) =>
                    setProcureModalState({ open: true, item: item ?? null })
                  }
                  onOpenBulkScan={() => setBulkScanOpen(true)}
                  onQuickNotice={showNotice}
                  onViewAllClick={() => setActiveSection('kurti-and-hijab-inventory')}
                />

                {/* 4. Live Bangladesh Order & Dispatch Feed + Courier Hub Health */}
                <OrdersAndLogistics
                  orders={orders}
                  currency={currency}
                  maxRows={5}
                  onSelectOrder={(ord) => setSelectedOrder(ord)}
                  onPrintManifest={handlePrintManifest}
                  onQuickNotice={showNotice}
                />

                {/* 5. Marketing ROAS, Territory Demand & Royale Loyalty */}
                <MarketingTerritoryLoyalty
                  currency={currency}
                  onInviteVips={() =>
                    showNotice('Royale Concierge invitations queued for Eid Gala Night.')
                  }
                  onInspectCustomers={() => setActiveSection('customer-analytics')}
                />

                {/* 6. NBR & Bank Compliant Financial Suite */}
                <ComplianceReportPanel
                  onDownloadMonthlyPdf={handleOpenMonthlyPdf}
                  onDownloadSalesCsv={handleDownloadSalesCsv}
                  onDownloadVatPack={handleOpenVatPack}
                />
              </>
            )}

            {activeSection === 'revenue-and-financials' && (
              <RevenueView
                currency={currency}
                grossRevenueBdt={grossRevenueBdt}
                netProfitBdt={netProfitBdt}
                expensesBdt={expensesBdt}
                onInspectInventory={() => setActiveSection('kurti-and-hijab-inventory')}
                onDownloadMonthlyPdf={handleOpenMonthlyPdf}
                onDownloadSalesCsv={handleDownloadSalesCsv}
                onDownloadVatPack={handleOpenVatPack}
                onQuickNotice={showNotice}
              />
            )}

            {activeSection === 'orders-and-delivery' && (
              <OrdersView
                orders={orders}
                currency={currency}
                onSelectOrder={(ord) => setSelectedOrder(ord)}
                onPrintManifest={handlePrintManifest}
                onOpenNewOrder={() => setNewOrderOpen(true)}
                onQuickNotice={showNotice}
              />
            )}

            {activeSection === 'kurti-and-hijab-inventory' && (
              <InventoryView
                items={inventory}
                procurements={procurements}
                currency={currency}
                onOpenStockModal={(item) => setEditingStockItem(item)}
                onOpenProcureModal={(item) =>
                  setProcureModalState({ open: true, item: item ?? null })
                }
                onOpenBulkScan={() => setBulkScanOpen(true)}
                onOpenAddSku={() => setAddSkuOpen(true)}
                onQuickNotice={showNotice}
              />
            )}

            {activeSection === 'customer-analytics' && (
              <CustomersView currency={currency} onQuickNotice={showNotice} />
            )}

            {activeSection === 'marketing-and-reports' && (
              <MarketingView
                currency={currency}
                onInviteVips={() =>
                  showNotice('Royale Concierge invitations queued for Eid Gala Night.')
                }
                onInspectCustomers={() => setActiveSection('customer-analytics')}
                onDownloadMonthlyPdf={handleOpenMonthlyPdf}
                onDownloadSalesCsv={handleDownloadSalesCsv}
                onDownloadVatPack={handleOpenVatPack}
              />
            )}
          </div>
        </main>
      </div>

      {/* Interactive Modals */}
      <StockAdjustmentModal
        item={editingStockItem}
        onClose={() => setEditingStockItem(null)}
        onSave={handleSaveStock}
      />

      <ProcureFabricModal
        open={procureModalState.open}
        prefillItem={procureModalState.item}
        currency={currency}
        onClose={() => setProcureModalState({ open: false, item: null })}
        onSubmit={handleSubmitProcurement}
      />

      <BulkScanModal
        open={bulkScanOpen}
        items={inventory}
        onClose={() => setBulkScanOpen(false)}
        onScanIncrement={handleBulkScanIncrement}
      />

      <OrderDetailModal
        order={selectedOrder}
        currency={currency}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateOrderStatus}
      />

      <NewOrderModal
        open={newOrderOpen}
        onClose={() => setNewOrderOpen(false)}
        onCreate={handleCreateOrder}
      />

      <AddSkuModal
        open={addSkuOpen}
        onClose={() => setAddSkuOpen(false)}
        onAdd={handleAddSku}
      />

      <ReportPreviewModal
        report={reportPreview}
        onClose={() => setReportPreview(null)}
        onDownloadHtml={handleDownloadPreviewHtml}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
          toastMsg
            ? 'translate-y-0 opacity-100'
            : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 max-w-md">
          <CheckCircle2 className="w-5 h-5 text-primary-container shrink-0" />
          <span className="text-[13px] font-medium">{toastMsg}</span>
        </div>
      </div>
    </div>
  );
}
