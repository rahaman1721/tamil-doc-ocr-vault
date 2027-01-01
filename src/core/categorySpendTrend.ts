import type { DocumentCategory, VaultDocumentRecord } from './types.ts';

export interface CategorySpendEntry {
  category: DocumentCategory;
  documentCount: number;
  totalInr: number;
  sharePercent: number;
}

export interface CategorySpendTrendSummary {
  grandTotalInr: number;
  topCategory: DocumentCategory | null;
  categories: CategorySpendEntry[];
}

export function summarizeCategorySpendTrend(records: VaultDocumentRecord[]): CategorySpendTrendSummary {
  const totals = new Map<DocumentCategory, { count: number; sum: number }>();
  let grandTotalInr = 0;

  for (const rec of records) {
    const amount = rec.amountInr !== null && rec.amountInr > 0 ? rec.amountInr : 0;
    grandTotalInr += amount;
    const cur = totals.get(rec.category) ?? { count: 0, sum: 0 };
    cur.count += 1;
    cur.sum += amount;
    totals.set(rec.category, cur);
  }

  const roundedGrand = Math.round(grandTotalInr * 100) / 100;
  const categories: CategorySpendEntry[] = Array.from(totals.entries())
    .map(([category, info]) => {
      const totalInr = Math.round(info.sum * 100) / 100;
      const sharePercent = roundedGrand > 0 ? Math.round((totalInr / roundedGrand) * 1000) / 10 : 0;
      return {
        category,
        documentCount: info.count,
        totalInr,
        sharePercent,
      };
    })
    .sort((a, b) => b.totalInr - a.totalInr || b.documentCount - a.documentCount);

  return {
    grandTotalInr: roundedGrand,
    topCategory: categories[0]?.category ?? null,
    categories,
  };
}
