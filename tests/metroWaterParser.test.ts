import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseWaterSupplyReceipt } from '../src/core/metroWaterParser.ts';

describe('Water Supply Receipt OCR Parser', () => {
  it('detects TWAD/CMWSSB authority, connection ID, and domestic vs commercial tier', () => {
    const twad = parseWaterSupplyReceipt('TWAD Board Domestic Supply | Connection ID: WTR-1916-09 | Payable: Rs. 360');
    assert.equal(twad.authority, 'TWAD');
    assert.equal(twad.connectionId, 'WTR-1916-09');
    assert.equal(twad.tariffTier, 'domestic');
    assert.equal(twad.amountInr, 360);

    const metro = parseWaterSupplyReceipt('CMWSSB MetroWater Commercial | Water ID: CHN-8812 | Charges: ₹1,200');
    assert.equal(metro.authority, 'CMWSSB');
    assert.equal(metro.tariffTier, 'commercial');
  });
});
