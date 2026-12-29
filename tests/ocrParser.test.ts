import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { detectDocumentCategory, parseExtractedDocumentText } from '../src/core/ocrParser.ts';

describe('Bilingual Tamil/English Civic & Bill OCR Parser', () => {
  it('parses TNEB consumer number, INR payable amount, due date & masks Aadhaar', () => {
    const sample =
      'TNPDCL Minnagam Bill | Consumer No: 05-412-009-882 | Payable Amount: Rs. 1,420 | Due Date: 15/01/2027 | ID: 4321 8765 1190';
    const res = parseExtractedDocumentText(sample);
    assert.equal(res.detectedCategory, 'tneb_eb_bill');
    assert.equal(res.consumerNumber, '05-412-009-882');
    assert.equal(res.amountInr, 1420);
    assert.equal(res.dueDateIso, '2027-01-15');
    assert.match(res.maskedPreviewText, /XXXX XXXX 1190/);
  });

  it('classifies Tamil municipal tax receipts & civic acknowledgements accurately', () => {
    assert.equal(detectDocumentCategory('மதுரை மாநகராட்சி வரி ரசீது #MDU-442'), 'corp_tax_receipt');
    assert.equal(detectDocumentCategory('CM Helpline 1100 புகார் எண்: CH-9012'), 'civic_grievance_ack');
  });
});
