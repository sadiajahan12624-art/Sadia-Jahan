import React from 'react';
import { CurrencyCode } from '../../types/atelier';
import { ComplianceReportPanel } from '../ComplianceReportPanel';
import { MarketingTerritoryLoyalty } from '../MarketingTerritoryLoyalty';

interface MarketingViewProps {
  currency: CurrencyCode;
  onInviteVips: () => void;
  onInspectCustomers: () => void;
  onDownloadMonthlyPdf: () => void;
  onDownloadSalesCsv: () => void;
  onDownloadVatPack: () => void;
}

export const MarketingView: React.FC<MarketingViewProps> = ({
  currency,
  onInviteVips,
  onInspectCustomers,
  onDownloadMonthlyPdf,
  onDownloadSalesCsv,
  onDownloadVatPack,
}) => {
  return (
    <div className="space-y-8">
      <div className="pt-2">
        <span className="text-[11px] uppercase tracking-widest text-primary font-bold">
          Growth &amp; Compliance · Attribution &amp; NBR Audit
        </span>
        <h1 className="font-display text-[32px] leading-tight text-on-surface font-semibold tracking-tight mt-1">
          Marketing ROAS &amp; Executive Reporting
        </h1>
        <p className="text-[15px] text-on-surface-variant mt-1">
          Multichannel campaign attribution across Meta, TikTok, and Gulshan PR Lookbooks plus
          statutory NBR VAT packs.
        </p>
      </div>

      <MarketingTerritoryLoyalty
        currency={currency}
        onInviteVips={onInviteVips}
        onInspectCustomers={onInspectCustomers}
      />

      <ComplianceReportPanel
        onDownloadMonthlyPdf={onDownloadMonthlyPdf}
        onDownloadSalesCsv={onDownloadSalesCsv}
        onDownloadVatPack={onDownloadVatPack}
      />
    </div>
  );
};
