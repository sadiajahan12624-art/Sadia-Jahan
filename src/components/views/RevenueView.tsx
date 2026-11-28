import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, CreditCard, Download } from 'lucide-react';
import { FINANCIAL_LEDGER } from '../../data/atelierData';
import { CurrencyCode } from '../../types/atelier';
import { downloadCsvFile, formatCurrency } from '../../utils/formatters';
import { ComplianceReportPanel } from '../ComplianceReportPanel';
import { FiscalTrajectoryChart } from '../FiscalTrajectoryChart';
import { RevenueByLineCard } from '../RevenueByLineCard';

interface RevenueViewProps {
  currency: CurrencyCode;
  grossRevenueBdt: number;
  netProfitBdt: number;
  expensesBdt: number;
  onInspectInventory: () => void;
  onDownloadMonthlyPdf: () => void;
  onDownloadSalesCsv: () => void;
  onDownloadVatPack: () => void;
  onQuickNotice: (msg: string) => void;
}

export const RevenueView: React.FC<RevenueViewProps> = ({
  currency,
  grossRevenueBdt,
  netProfitBdt,
  expensesBdt,
  onInspectInventory,
  onDownloadMonthlyPdf,
  onDownloadSalesCsv,
  onDownloadVatPack,
  onQuickNotice,
}) => {
  const [ledgerFilter, setLedgerFilter] = useState<'All' | 'Credit' | 'Debit'>('All');

  const filteredEntries = FINANCIAL_LEDGER.filter((e) =>
    ledgerFilter === 'All' ? true : e.type === ledgerFilter
  );

  const exportLedgerCsv = () => {
    downloadCsvFile(
      'Nuraya_Atelier_GL_Ledger.csv',
      ['Date', 'Reference', 'Description', 'Channel', 'Type', 'VAT (BDT)', 'Amount (BDT)'],
      filteredEntries.map((e) => [
        e.date,
        e.reference,
        e.description,
        e.channel,
        e.type,
        e.vatBdt,
        e.amountBdt,
      ])
    );
    onQuickNotice('Exported general ledger transactions to CSV.');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-primary font-bold">
            Treasury · bKash, Nagad &amp; Salon Settlement
          </span>
          <h1 className="font-display text-[32px] leading-tight text-on-surface font-semibold tracking-tight mt-1">
            Revenue &amp; Financial Ledger
          </h1>
          <p className="text-[15px] text-on-surface-variant mt-1">
            Consolidated cashflow, boutique VAT reconciliation, and Mirpur artisan payroll accounting.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-surface-container-lowest px-5 py-3 rounded-xl shadow-sm">
          <div>
            <span className="text-[11px] uppercase text-on-surface-variant block">Gross</span>
            <span className="font-data text-[15px] font-bold text-on-surface tabular-nums">
              {formatCurrency(grossRevenueBdt, currency, { compact: true })}
            </span>
          </div>
          <span className="text-outline-variant">|</span>
          <div>
            <span className="text-[11px] uppercase text-on-surface-variant block">Expenses</span>
            <span className="font-data text-[15px] font-bold text-secondary tabular-nums">
              {formatCurrency(expensesBdt, currency, { compact: true })}
            </span>
          </div>
          <span className="text-outline-variant">|</span>
          <div>
            <span className="text-[11px] uppercase text-on-surface-variant block">Net Profit</span>
            <span className="font-data text-[15px] font-bold text-primary tabular-nums">
              {formatCurrency(netProfitBdt, currency, { compact: true })}
            </span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FiscalTrajectoryChart currency={currency} />
        <RevenueByLineCard currency={currency} onInspectInventory={onInspectInventory} />
      </section>

      {/* Settlement Ledger Table */}
      <section className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-primary" />
            <div>
              <h2 className="font-display text-[20px] text-on-surface font-semibold">
                Gateway &amp; Supplier Settlement Journal
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                Verified payouts from bKash Merchant, Gulshan POS, Pathao COD, and loom purchase orders.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center bg-surface-container-high p-1 rounded-xl">
              {(['All', 'Credit', 'Debit'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setLedgerFilter(tab)}
                  className={`px-3 py-1 rounded-lg text-[11px] transition-colors ${
                    ledgerFilter === tab
                      ? 'bg-surface-container-lowest text-primary font-bold shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={exportLedgerCsv}
              className="px-3.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-[12px] font-semibold text-on-surface flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-primary" />
              <span>Export Journal</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high text-on-surface-variant text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4 font-semibold">Date &amp; Ref</th>
                <th className="py-3 px-4 font-semibold">Description</th>
                <th className="py-3 px-4 font-semibold">Channel</th>
                <th className="py-3 px-4 font-semibold text-right">7.5% VAT</th>
                <th className="py-3 px-4 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high text-[13px]">
              {filteredEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-surface-container-low/60">
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-data font-semibold text-on-surface">{entry.reference}</div>
                    <div className="text-[11px] text-on-surface-variant">{entry.date}</div>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface font-medium">{entry.description}</td>
                  <td className="py-3.5 px-4 text-on-surface-variant whitespace-nowrap">
                    {entry.channel}
                  </td>
                  <td className="py-3.5 px-4 text-right font-data text-on-surface-variant tabular-nums whitespace-nowrap">
                    {entry.vatBdt > 0
                      ? formatCurrency(entry.vatBdt, currency, { withSpace: true })
                      : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 font-data font-bold tabular-nums ${
                        entry.type === 'Credit' ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {entry.type === 'Credit' ? (
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                      {entry.type === 'Credit' ? '+' : '-'}
                      {formatCurrency(entry.amountBdt, currency, { withSpace: true })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ComplianceReportPanel
        onDownloadMonthlyPdf={onDownloadMonthlyPdf}
        onDownloadSalesCsv={onDownloadSalesCsv}
        onDownloadVatPack={onDownloadVatPack}
      />
    </div>
  );
};
