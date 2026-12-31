import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createVerifiedVaultBackup } from '../src/core/backupChecksum.ts';
import { importVerifiedVaultBackup } from '../src/core/vaultBackupImporter.ts';
import type { VaultDocumentRecord } from '../src/core/types.ts';

describe('SHA-256 Verified Vault Backup Importer', () => {
  it('restores valid signed backups and rejects tampered payloads', () => {
    const sample: VaultDocumentRecord = {
      id: 'd1',
      title: 'TNEB Bill',
      category: 'tneb_eb_bill',
      referenceNumber: null,
      consumerNumber: '05-412-009',
      amountInr: 1420,
      dueDateIso: '2027-01-15',
      maskedText: 'Aadhaar XXXX XXXX 1190',
      tags: [],
      createdAt: '2026-12-31T00:00:00Z',
    };

    const envelope = createVerifiedVaultBackup([sample]);
    const restored = importVerifiedVaultBackup(JSON.stringify(envelope));
    assert.equal(restored.length, 1);

    const tampered = { ...envelope, documents: [{ ...sample, amountInr: 9999 }] };
    assert.throws(() => importVerifiedVaultBackup(JSON.stringify(tampered)), /SHA-256 integrity verification failed/);
  });
});
