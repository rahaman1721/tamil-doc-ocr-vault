/**
 * Masks sensitive 12-digit Aadhaar-format numbers, PANs, and phone numbers
 * so stored previews and exported summaries never expose raw personal identifiers.
 */
export function maskSensitiveDocumentIds(rawText: string): string {
  return rawText
    .replace(/\b\d{4}[\s-]?\d{4}[\s-]?(\d{4})\b/g, 'XXXX XXXX $1')
    .replace(/\b([A-Z]{3})[A-Z]{2}\d{4}([A-Z])\b/g, '$1******$2')
    .replace(/(?:\+91[\s-]?)?([6-9]\d)\d{6}(\d{2})\b/g, '+91 $1******$2');
}

export function containsUnmaskedAadhaar(text: string): boolean {
  return /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(text);
}
