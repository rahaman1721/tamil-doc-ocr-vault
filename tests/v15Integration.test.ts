import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseLpgSubsidyReceipt } from '../src/core/lpgSubsidyParser.ts';
import { parseAndRedactPassportText } from '../src/core/passportPrivacyParser.ts';
import { findVaultDuplicates } from '../src/core/vaultDeduplicator.ts';
import { summarizeCategorySpendTrend } from '../src/core/categorySpendTrend.ts';
import { verifyZeroPiiLeakBeforeExport } from '../src/core/vaultExportGuard.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('v1.5 Tamil Doc Vault Redaction, Dedupe & Spend Integration', () => {
  it('parses LPG & passport docs without PII leaks, checks duplicates, and rolls up spend', () => {
    const lpg = parseLpgSubsidyReceipt('BharatGas Consumer ID 912345678901 Refill Paid Rs. 880 DBT INR 250');
    const pass = parseAndRedactPassportText('Passport No A4829104 Date of Expiry 2032-05-14');

    const docs: VaultDocumentRecord[] = [
      {
        id: 'lpg-1',
        title: 'BharatGas Refill',
        category: 'warranty_invoice',
        referenceNumber: null,
        consumerNumber: lpg.maskedLpgId,
        amountInr: lpg.billAmountInr,
        dueDateIso: null,
        maskedText: lpg.maskedSummary,
        tags: ['lpg'],
        createdAt: '2027-01-01T08:00:00Z',
      },
      {
        id: 'pass-1',
        title: 'Passport Scan',
        category: 'identity_masked',
        referenceNumber: pass.maskedPassportNumber,
        consumerNumber: null,
        amountInr: null,
        dueDateIso: pass.expiryDateIso,
        maskedText: pass.redactedPreview,
        tags: ['id'],
        createdAt: '2027-01-01T08:05:00Z',
      },
    ];

    const exportGuard = verifyZeroPiiLeakBeforeExport(docs);
    const dupes = findVaultDuplicates(docs);
    const trend = summarizeCategorySpendTrend(docs);

    assert.equal(exportGuard.safeToExport, true);
    assert.equal(dupes.length, 0);
    assert.equal(trend.grandTotalInr, 880);
    assert.equal(trend.topCategory, 'warranty_invoice');
  });
});
