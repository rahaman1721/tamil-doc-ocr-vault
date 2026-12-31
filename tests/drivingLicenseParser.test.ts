import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseTnDrivingLicence } from '../src/core/drivingLicenseParser.ts';

describe('Tamil Nadu RTO Driving Licence OCR Parser', () => {
  it('detects Madurai TN58/TN59/TN64 RTO codes, expiry date & masks licence serial', () => {
    const dl = parseTnDrivingLicence('TN58 20220019842 | Valid Till: 18/05/2035');
    assert.equal(dl.rtoCode, 'TN58');
    assert.equal(dl.isMaduraiRto, true);
    assert.equal(dl.maskedLicenceNumber, 'TN58-XXXX-9842');
    assert.equal(dl.validTillIso, '2035-05-18');
  });
});
