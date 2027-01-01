import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { findVaultDuplicates } from '../src/core/vaultDeduplicator.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

const SAMPLE_DOCS: VaultDocumentRecord[] = [
  {
    id: 'd1',
    title: 'TNEB Bill Jan',
    category: 'tneb_eb_bill',
    referenceNumber: null,
    consumerNumber: '05-123-456',
    amountInr: 1420,
    dueDateIso: '2027-01-20',
    maskedText: 'clean',
    tags: [],
    createdAt: '2027-01-01T00:00:00Z',
  },
  {
    id: 'd2',
    title: 'TNEB Bill Jan Copy',
    category: 'tneb_eb_bill',
    referenceNumber: null,
    consumerNumber: '05-123-456',
    amountInr: 1420,
    dueDateIso: '2027-01-20',
    maskedText: 'clean',
    tags: [],
    createdAt: '2027-01-01T01:00:00Z',
  },
];

describe('findVaultDuplicates', () => {
  it('detects duplicate scans sharing category, consumerNumber, and INR amount', () => {
    const pairs = findVaultDuplicates(SAMPLE_DOCS);
    assert.equal(pairs.length, 1);
    assert.equal(pairs[0]?.primaryId, 'd1');
    assert.equal(pairs[0]?.duplicateId, 'd2');
  });
});
