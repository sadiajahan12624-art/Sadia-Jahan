import { CurrencyCode } from '../types/atelier';

export const USD_EXCHANGE_RATE = 121.5;

export function formatCurrency(
  amountBdt: number,
  currency: CurrencyCode = 'BDT',
  options?: { compact?: boolean; withSpace?: boolean }
): string {
  const value = currency === 'USD' ? amountBdt / USD_EXCHANGE_RATE : amountBdt;
  const symbol = currency === 'USD' ? '$' : '৳';
  const spacer = options?.withSpace ? ' ' : '';

  if (options?.compact) {
    if (value >= 1_000_000) {
      return `${symbol}${spacer}${(value / 1_000_000).toFixed(2)}M`;
    }
    if (value >= 1_000) {
      return `${symbol}${spacer}${Math.round(value / 1_000)}k`;
    }
  }

  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: currency === 'USD' ? 0 : 0,
  }).format(Math.round(value));

  return `${symbol}${spacer}${formatted}`;
}

export function calculateGrossMargin(cost: number, price: number): string {
  if (price <= 0) return '0.0%';
  return `${(((price - cost) / price) * 100).toFixed(1)}%`;
}

export function downloadCsvFile(
  filename: string,
  headers: string[],
  rows: (string | number)[][]
): void {
  const escapeCell = (cell: string | number) => {
    const str = String(cell ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent =
    '\uFEFF' +
    [headers.map(escapeCell).join(','), ...rows.map((row) => row.map(escapeCell).join(','))].join(
      '\n'
    );

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function downloadHtmlReport(filename: string, title: string, bodyHtml: string): void {
  const doc = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body { font-family: Georgia, serif; color: #211a17; background: #fff8f6; padding: 40px; max-width: 820px; margin: 0 auto; }
    h1 { font-size: 24px; color: #775a19; margin-bottom: 4px; }
    .meta { font-family: sans-serif; font-size: 12px; color: #4e4639; margin-bottom: 24px; border-bottom: 1px solid #d1c5b4; padding-bottom: 12px; }
    table { width: 100%; border-collapse: collapse; font-family: sans-serif; font-size: 13px; margin-top: 16px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #eedfda; }
    th { background: #f4e5e0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; }
    .num { text-align: right; font-family: monospace; }
    .footer { margin-top: 28px; font-family: sans-serif; font-size: 11px; color: #7f7667; }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;

  const blob = new Blob([doc], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
