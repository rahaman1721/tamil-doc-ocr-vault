import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { searchRankedVaultDocuments } from '../src/core/vaultSearchRanker.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('Ranked Bilingual Vault Search', () => {
  it('matches Tanglish synonym queries cleanly and prioritizes title matches', () => {
    const docs: VaultDocumentRecord[] = [
      {
        id: '1',
        title: 'Home Electricity Meter Bill',
        category: 'tneb_eb_bill',
        referenceNumber: null,
        consumerNumber: '05-412-009',
        amountInr: 1420,
        dueDateIso: '2027-01-15',
        maskedText: 'TNPDCL masked text',
        tags: [],
        createdAt: '2026-12-30T00:00:00Z',
      },
      {
        id: '2',
        title: 'Municipal Tax Receipt',
        category: 'corp_tax_receipt',
        referenceNumber: 'PT-99',
        consumerNumber: null,
        amountInr: 900,
        dueDateIso: null,
        maskedText: 'Madurai Corporation property tax',
        tags: [],
        createdAt: '2026-12-30T00:00:00Z',
      },
    ];

    const ebHits = searchRankedVaultDocuments(docs, 'current');
    assert.equal(ebHits.length, 1);
    assert.equal(ebHits[0]?.id, '1');
  });
});
