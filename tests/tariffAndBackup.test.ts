import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { estimateDomesticTnebBill } from '../src/core/tnebTariff.ts';
import { createVerifiedVaultBackup, verifyVaultBackupIntegrity } from '../src/core/backupChecksum.ts';
import { createInMemoryVaultDriver, DocumentVaultService } from '../src/core/vaultStore.ts';

describe('TNEB Domestic Slab Estimator & Vault Checksum', () => {
  it('computes 0 INR for <=100 free domestic units and stepped slabs above 100', () => {
    const free = estimateDomesticTnebBill(95);
    assert.equal(free.estimatedEnergyChargeInr, 0);
    assert.equal(free.freeSubsidyUnits, 95);

    const mid = estimateDomesticTnebBill(250);
    // 100*0 + 100*2.35 + 50*4.7 = 235 + 235 = 470
    assert.equal(mid.estimatedEnergyChargeInr, 470);
  });

  it('detects tampered vault backup payloads cleanly via SHA-256 verification', async () => {
    const vault = new DocumentVaultService(createInMemoryVaultDriver());
    await vault.addFromRawText({
      title: 'TNEB Bill',
      rawText: 'TNPDCL Consumer No: 05-412-001 Amount: Rs. 470',
    });
    const docs = await vault.list();
    const backup = createVerifiedVaultBackup(docs);
    assert.equal(verifyVaultBackupIntegrity(backup), true);

    const tampered = {
      ...backup,
      documents: [{ ...backup.documents[0]!, amountInr: 1 }],
    };
    assert.equal(verifyVaultBackupIntegrity(tampered), false);
  });
});
