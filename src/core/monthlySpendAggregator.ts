import type { VaultDocumentRecord } from './types.ts';

export interface MonthlySpendBucket {
  monthKey: string;
  totalInr: number;
  receiptCount: number;
}

export function aggregateMonthlyReceiptSpend(docs: VaultDocumentRecord[]): MonthlySpendBucket[] {
  const byMonth = new Map<string, MonthlySpendBucket>();
  for (const doc of docs) {
    if (!doc.amountInr || doc.amountInr <= 0) continue;
    const monthKey = (doc.dueDateIso ?? doc.createdAt).slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(monthKey)) continue;
    const entry = byMonth.get(monthKey) ?? { monthKey, totalInr: 0, receiptCount: 0 };
    entry.totalInr = Math.round((entry.totalInr + doc.amountInr + Number.EPSILON) * 100) / 100;
    entry.receiptCount += 1;
    byMonth.set(monthKey, entry);
  }
  return Array.from(byMonth.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey));
}
