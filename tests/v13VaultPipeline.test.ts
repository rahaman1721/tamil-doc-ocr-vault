import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseExtractedDocumentText } from '../src/core/ocrParser.ts';
import { parsePropertyTaxReceipt } from '../src/core/propertyTaxParser.ts';
import { parseWaterSupplyReceipt } from '../src/core/metroWaterParser.ts';
import { evaluateDueDateStatus } from '../src/core/dueDateReminder.ts';
import { searchRankedVaultDocuments } from '../src/core/vaultSearchRanker.ts';
import { verifyZeroPiiLeakBeforeExport } from '../src/core/vaultExportGuard.ts';
import { createVerifiedVaultBackup, verifyVaultBackupIntegrity } from '../src/core/backupChecksum.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('Tamil Doc OCR Vault v1.3 Full Offline Pipeline', () => {
  it('parses receipts, masks PII, checks due dates, ranks bilingual search & signs SHA-256 backup', () => {
    const raw =
      'Madurai Corporation Property Tax | Assessment No: MDU-PT-404 | Ward: 12 | Due Date: 03/01/2027 | Total: Rs. 1,650 | Aadhaar: 9876 5432 1098';
    const meta = parseExtractedDocumentText(raw);
    const prop = parsePropertyTaxReceipt(raw);
    assert.equal(prop.wardNumber, 12);

    const water = parseWaterSupplyReceipt('TWAD Supply | Connection ID: WTR-442 | Payable: Rs. 240');
    assert.equal(water.authority, 'TWAD');

    const rec: VaultDocumentRecord = {
      id: 'v-int-1',
      title: 'Madurai House Tax H2',
      category: meta.detectedCategory,
      referenceNumber: prop.assessmentNumber,
      consumerNumber: null,
      amountInr: meta.amountInr,
      dueDateIso: meta.dueDateIso,
      maskedText: meta.maskedPreviewText,
      tags: ['tax'],
      createdAt: '2026-12-30T00:00:00Z',
    };

    const due = evaluateDueDateStatus(rec.dueDateIso, '2026-12-30');
    assert.equal(due.urgency, 'due_soon');

    const ranked = searchRankedVaultDocuments([rec], 'vari');
    assert.equal(ranked.length, 1);

    const safety = verifyZeroPiiLeakBeforeExport([rec]);
    assert.equal(safety.safeToExport, true);

    const backup = createVerifiedVaultBackup([rec]);
    assert.equal(verifyVaultBackupIntegrity(backup), true);
  });
});
