import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { verifyZeroPiiLeakBeforeExport } from '../src/core/vaultExportGuard.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('Vault Zero-PII Export Guard', () => {
  it('blocks export when an unmasked Aadhaar or PAN leaks into document text', () => {
    const unsafeDoc: VaultDocumentRecord = {
      id: 'bad-1',
      title: 'Unmasked Slip',
      category: 'identity_masked',
      referenceNumber: null,
      consumerNumber: null,
      amountInr: null,
      dueDateIso: null,
      maskedText: 'Raw Aadhaar 4321 8765 1190 leaked',
      tags: [],
      createdAt: '2026-12-30T00:00:00Z',
    };

    const res = verifyZeroPiiLeakBeforeExport([unsafeDoc]);
    assert.equal(res.safeToExport, false);
    assert.deepEqual(res.flaggedDocumentIds, ['bad-1']);
  });
});
