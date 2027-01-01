import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseAndRedactPassportText } from '../src/core/passportPrivacyParser.ts';

describe('parseAndRedactPassportText', () => {
  it('masks passport and Madurai file numbers while preserving expiry ISO date', () => {
    const res = parseAndRedactPassportText(
      'REPUBLIC OF INDIA PASSPORT No Z5192847 File No MD2078841920423 Date of Expiry 18/08/2031',
    );
    assert.equal(res.matched, true);
    assert.equal(res.maskedPassportNumber, 'Z****847');
    assert.equal(res.expiryDateIso, '2031-08-18');
    assert.ok(!res.redactedPreview.includes('Z5192847'));
    assert.ok(!res.redactedPreview.includes('MD2078841920423'));
  });
});
