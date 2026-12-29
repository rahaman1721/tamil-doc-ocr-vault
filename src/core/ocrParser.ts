import { maskSensitiveDocumentIds } from './piiRedactor.ts';
import type { DocumentCategory, ParsedDocumentMetadata } from './types.ts';

function parseDateToIso(text: string): string | null {
  const m = text.match(/\b(\d{2})[\/\-](\d{2})[\/\-](20\d{2})\b/);
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const day = Number(dd);
  const month = Number(mm);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return `${yyyy}-${mm}-${dd}`;
}

function parseAmountInr(text: string): number | null {
  const m = text.match(/(?:total|amount|payable|கட்டணம்|மொத்தம்|₹|rs\.?)\s*[:\-]?\s*₹?\s*([0-9][0-9,]*(?:\.\d{1,2})?)/i);
  if (!m || !m[1]) return null;
  const num = Number(m[1].replace(/,/g, ''));
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function detectDocumentCategory(text: string): DocumentCategory {
  const lower = text.toLowerCase();
  if (/tneb|tnpdcl|tangedco|minnagam|மின்\s*எண்|மின்சார/.test(lower)) return 'tneb_eb_bill';
  if (/madurai\s*corporation|property\s*tax|water\s*tax|மாநகராட்சி|வரி\s*ரசீது/.test(lower)) return 'corp_tax_receipt';
  if (/grievance|complaint|cmhelpline|1100|புகார்\s*எண்/.test(lower)) return 'civic_grievance_ack';
  if (/aadhaar|pan\s*card|uidai|ஆதார்/.test(lower)) return 'identity_masked';
  return 'warranty_invoice';
}

/**
 * Deterministic Tamil/English OCR text parser extracting consumer IDs, reference IDs,
 * payable amounts, and due dates while auto-masking personal identity numbers.
 */
export function parseExtractedDocumentText(rawText: string): ParsedDocumentMetadata {
  const maskedPreviewText = maskSensitiveDocumentIds(rawText);
  const detectedCategory = detectDocumentCategory(rawText);

  const consumerMatch = rawText.match(/(?:consumer\s*(?:no|id|#)|service\s*no|மின்\s*எண்)\s*[:\-]?\s*([A-Z0-9\-]{6,22})/i);
  const refMatch = rawText.match(/(?:ref(?:erence)?|receipt|ack(?:nowledgement)?|புகார்\s*எண்|ரசீது\s*எண்)\s*(?:no|#)?\s*[:\-]?\s*([A-Z0-9\-\/]{4,28})/i);

  return {
    detectedCategory,
    referenceNumber: refMatch?.[1]?.trim() ?? null,
    consumerNumber: consumerMatch?.[1]?.trim() ?? null,
    amountInr: parseAmountInr(rawText),
    dueDateIso: parseDateToIso(rawText),
    maskedPreviewText,
  };
}
