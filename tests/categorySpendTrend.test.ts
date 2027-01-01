import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { summarizeCategorySpendTrend } from '../src/core/categorySpendTrend.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('summarizeCategorySpendTrend', () => {
  it('computes totals and percentage shares sorted descending by spend', () => {
    const docs: VaultDocumentRecord[] = [
      {
        id: '1',
        title: 'EB',
        category: 'tneb_eb_bill',
        referenceNumber: null,
        consumerNumber: '1',
        amountInr: 3000,
        dueDateIso: null,
        maskedText: '',
        tags: [],
        createdAt: '2027-01-01T00:00:00Z',
      },
      {
        id: '2',
        title: 'Corp Tax',
        category: 'corp_tax_receipt',
        referenceNumber: '2',
        consumerNumber: null,
        amountInr: 1000,
        dueDateIso: null,
        maskedText: '',
        tags: [],
        createdAt: '2027-01-01T00:00:00Z',
      },
    ];
    const summary = summarizeCategorySpendTrend(docs);
    assert.equal(summary.grandTotalInr, 4000);
    assert.equal(summary.topCategory, 'tneb_eb_bill');
    assert.equal(summary.categories[0]?.sharePercent, 75);
    assert.equal(summary.categories[1]?.sharePercent, 25);
  });
});
