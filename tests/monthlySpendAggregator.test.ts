import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { aggregateMonthlyReceiptSpend } from '../src/core/monthlySpendAggregator.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('Monthly Civic Bill Spend Aggregator', () => {
  it('groups TNEB and tax amounts by YYYY-MM chronological buckets', () => {
    const docs: VaultDocumentRecord[] = [
      {
        id: 'a',
        title: 'EB Nov',
        category: 'tneb_eb_bill',
        referenceNumber: null,
        consumerNumber: null,
        amountInr: 1200,
        dueDateIso: '2026-11-15',
        maskedText: '',
        tags: [],
        createdAt: '2026-11-02T00:00:00Z',
      },
      {
        id: 'b',
        title: 'Tax Nov',
        category: 'corp_tax_receipt',
        referenceNumber: null,
        consumerNumber: null,
        amountInr: 800,
        dueDateIso: '2026-11-28',
        maskedText: '',
        tags: [],
        createdAt: '2026-11-10T00:00:00Z',
      },
    ];
    const buckets = aggregateMonthlyReceiptSpend(docs);
    assert.equal(buckets.length, 1);
    assert.equal(buckets[0]?.totalInr, 2000);
    assert.equal(buckets[0]?.receiptCount, 2);
  });
});
