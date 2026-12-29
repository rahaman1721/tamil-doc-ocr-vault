import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createInMemoryVaultDriver, DocumentVaultService } from '../src/core/vaultStore.ts';

describe('Offline Document Vault CRUD & Redacted Export', () => {
  it('stores masked civic records, filters by search, and exports zero unmasked Aadhaar numbers', async () => {
    const vault = new DocumentVaultService(createInMemoryVaultDriver());
    await vault.addFromRawText({
      title: 'Madurai Corp Property Tax',
      rawText: 'Madurai Corporation Property Tax Receipt No: TAX-2026-881 Payable: Rs. 3200 Aadhaar 9876 5432 1098',
      tags: ['madurai', 'tax'],
    });
    await vault.addFromRawText({
      title: 'TNEB Bill Dec',
      rawText: 'TNPDCL Consumer No: 05-999-111 Amount: Rs. 950 Due: 10/01/2027',
    });

    const found = await vault.search('TAX-2026-881');
    assert.equal(found.length, 1);
    assert.equal(found[0]?.referenceNumber, 'TAX-2026-881');

    const json = await vault.exportRedactedJson();
    assert.doesNotMatch(json, /9876 5432 1098/);
    assert.match(json, /XXXX XXXX 1098/);
  });
});
