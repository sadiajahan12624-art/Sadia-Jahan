import React from 'react';
import { BadgeCheck, FileSpreadsheet, FileText, ShieldCheck } from 'lucide-react';

interface ComplianceReportPanelProps {
  onDownloadMonthlyPdf: () => void;
  onDownloadSalesCsv: () => void;
  onDownloadVatPack: () => void;
}

export const ComplianceReportPanel: React.FC<ComplianceReportPanelProps> = ({
  onDownloadMonthlyPdf,
  onDownloadSalesCsv,
  onDownloadVatPack,
}) => {
  return (
    <section className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <FileText className="w-4 h-4 text-primary" />
            <span className="text-[11px] uppercase tracking-widest text-primary font-bold">
              NBR &amp; Bank Compliant Financial Suite
            </span>
          </div>
          <h2 className="font-display text-[20px] text-on-surface font-semibold">
            Fiscal Close &amp; Atelier Audit Reporting
          </h2>
          <p className="text-[13px] text-on-surface-variant mt-1">
            Export verified monthly financial summaries, bKash Merchant reconciliation statements,
            and National Board of Revenue (NBR) VAT forms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadMonthlyPdf}
            className="px-4 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-lg text-[12px] font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-secondary" />
            <span>Monthly PDF Ledger</span>
          </button>

          <button
            type="button"
            onClick={onDownloadSalesCsv}
            className="px-4 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-lg text-[12px] font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <FileSpreadsheet className="w-4 h-4 text-primary" />
            <span>Excel / CSV Sales Log</span>
          </button>

          <button
            type="button"
            onClick={onDownloadVatPack}
            className="px-4 py-2.5 bg-primary text-on-primary hover:bg-on-primary-container rounded-lg text-[12px] font-semibold transition-colors flex items-center gap-2 shadow-xs whitespace-nowrap"
          >
            <BadgeCheck className="w-4 h-4" />
            <span>NBR Mushak 9.1 VAT Pack</span>
          </button>
        </div>
      </div>

      <div className="mt-5 pt-3.5 bg-surface-container-low px-4 py-3 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-on-surface-variant">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span>
            All gross sales include 7.5% Boutique VAT in accordance with Bangladesh Gazette S.R.O rules.
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-data whitespace-nowrap">
          <span>TIN: 4892-0941-00</span>
          <span>BIN: 001948291-0101</span>
        </div>
      </div>
    </section>
  );
};
