import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseLpgSubsidyReceipt } from '../src/core/lpgSubsidyParser.ts';

describe('parseLpgSubsidyReceipt', () => {
  it('extracts Indane provider, masks LPG consumer ID, and captures PAHAL subsidy amount', () => {
    const res = parseLpgSubsidyReceipt(
      'Indane LPG Cash Memo Consumer No: 7000123498765432 Refill Paid Rs. 905.50 Subsidy Credited INR 300',
    );
    assert.equal(res.matched, true);
    assert.equal(res.provider, 'Indane');
    assert.equal(res.maskedLpgId, '************5432');
    assert.equal(res.billAmountInr, 905.5);
    assert.equal(res.subsidyCreditInr, 300);
    assert.ok(!res.maskedSummary.includes('7000123498765432'));
  });
});
