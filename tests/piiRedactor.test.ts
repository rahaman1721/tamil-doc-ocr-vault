import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { containsUnmaskedAadhaar, maskSensitiveDocumentIds } from '../src/core/piiRedactor.ts';

describe('Document PII Masking & Redaction', () => {
  it('masks 12-digit Aadhaar, PAN & Indian phone numbers while keeping last 4/2 digits', () => {
    const raw = 'Aadhaar 4321 8765 1190 PAN ABCDE1234F Mobile +91 9842100112';
    const masked = maskSensitiveDocumentIds(raw);
    assert.equal(containsUnmaskedAadhaar(masked), false);
    assert.match(masked, /XXXX XXXX 1190/);
    assert.match(masked, /ABC\*\*\*\*\*\*F/);
    assert.match(masked, /\+91 98\*\*\*\*\*\*12/);
  });
});
