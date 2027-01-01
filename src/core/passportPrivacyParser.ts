import { maskSensitiveDocumentIds } from './piiRedactor.ts';

export interface PassportPrivacyParseResult {
  matched: boolean;
  maskedPassportNumber: string | null;
  expiryDateIso: string | null;
  redactedPreview: string;
}

/**
 * Extracts expiry metadata from Indian Passport OCR text while irreversibly redacting
 * passport numbers and file numbers before vault persistence.
 */
export function parseAndRedactPassportText(rawText: string): PassportPrivacyParseResult {
  const isPassport = /\b(PASSPORT|REPUBLIC OF INDIA|PASSPORT SEVA|DATE OF EXPIRY)\b/i.test(rawText);
  const passMatch = rawText.match(/\b([A-Z]\d{7})\b/);

  if (!isPassport && !passMatch) {
    return {
      matched: false,
      maskedPassportNumber: null,
      expiryDateIso: null,
      redactedPreview: maskSensitiveDocumentIds(rawText),
    };
  }

  let redacted = rawText;
  let maskedPassportNumber: string | null = null;
  if (passMatch?.[1]) {
    const rawNum = passMatch[1];
    maskedPassportNumber = `${rawNum[0]}****${rawNum.slice(-3)}`;
    redacted = redacted.replace(new RegExp(`\\b${rawNum}\\b`, 'g'), maskedPassportNumber);
  }

  redacted = redacted.replace(/\b(MD\d{10,13}|[A-Z]{2}\d{10,15})\b/g, (fileNo) => `FILE****${fileNo.slice(-4)}`);

  const isoMatch = rawText.match(/(?:Expiry|Valid\s*(?:Till|Upto))[:\s]*(\d{4}-\d{2}-\d{2})/i);
  const dmyMatch = rawText.match(/(?:Expiry|Valid\s*(?:Till|Upto))[:\s]*(\d{2})\/(\d{2})\/(\d{4})/i);
  let expiryDateIso: string | null = isoMatch?.[1] ?? null;
  if (!expiryDateIso && dmyMatch?.[1] && dmyMatch[2] && dmyMatch[3]) {
    expiryDateIso = `${dmyMatch[3]}-${dmyMatch[2]}-${dmyMatch[1]}`;
  }

  return {
    matched: true,
    maskedPassportNumber,
    expiryDateIso,
    redactedPreview: maskSensitiveDocumentIds(redacted),
  };
}
