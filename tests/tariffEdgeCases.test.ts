import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { estimateDomesticTnebBill } from '../src/core/tnebTariff.ts';

describe('TNEB Domestic Slab Boundary Validation', () => {
  it('returns zero cost within 100-unit free subsidy band and handles high slabs cleanly', () => {
    const subsidized = estimateDomesticTnebBill(100);
    assert.equal(subsidized.estimatedEnergyChargeInr, 0);
    assert.equal(subsidized.freeSubsidyUnits, 100);

    const upper = estimateDomesticTnebBill(550);
    assert.ok(upper.estimatedEnergyChargeInr > 1500);
    assert.equal(upper.slabBreakdown.length, 5);
  });

  it('rejects negative or non-finite unit readings', () => {
    assert.throws(() => estimateDomesticTnebBill(-5), /non-negative finite number/);
    assert.throws(() => estimateDomesticTnebBill(Number.NaN), /non-negative finite number/);
  });
});
