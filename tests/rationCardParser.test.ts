import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseTamilRationCard } from '../src/core/rationCardParser.ts';

describe('TNPDS Smart Ration Card OCR Parser', () => {
  it('identifies Tamil Nadu Civil Supplies category and masks 12-digit card IDs', () => {
    const res = parseTamilRationCard('TNPDS Smart Card | Category: NPHH | Card No: 331002994412');
    assert.equal(res.isTamilNaduCivilSupplies, true);
    assert.equal(res.cardCategory, 'NPHH');
    assert.equal(res.cardNumberMasked, 'XXXX-XXXX-4412');
  });
});
