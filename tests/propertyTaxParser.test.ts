import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parsePropertyTaxReceipt } from '../src/core/propertyTaxParser.ts';

describe('Madurai Corporation Property Tax OCR Parser', () => {
  it('extracts assessment ID, ward, half-year cycle, and payable amount cleanly', () => {
    const parsed = parsePropertyTaxReceipt(
      'Madurai Corporation Property Tax | Assessment No: MDU-PT-90841 | Ward: 42 | H2 2026-27 | Total: Rs. 2,850',
    );
    assert.equal(parsed.isMaduraiCorporation, true);
    assert.equal(parsed.assessmentNumber, 'MDU-PT-90841');
    assert.equal(parsed.wardNumber, 42);
    assert.equal(parsed.halfYearLabel, 'H2 2026-27');
    assert.equal(parsed.payableInr, 2850);
  });
});
