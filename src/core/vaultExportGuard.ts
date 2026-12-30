import { containsUnmaskedAadhaar } from './piiRedactor.ts';
import type { VaultDocumentRecord } from './types.ts';

const PAN_RAW_PATTERN = /\b[A-Z]{5}\d{4}[A-Z]\b/;
const PHONE_RAW_PATTERN = /(?:\+91[\s-]?)?[6-9]\d{9}\b/;

export interface VaultExportLeakCheck {
  safeToExport: boolean;
  flaggedDocumentIds: string[];
  reason: string;
}

/**
 * Fail-closed guard verifying zero raw Aadhaar, PAN, or Indian phone numbers exist
 * in document records prior to backup download or external sharing.
 */
export function verifyZeroPiiLeakBeforeExport(documents: VaultDocumentRecord[]): VaultExportLeakCheck {
  const flaggedDocumentIds: string[] = [];

  for (const doc of documents) {
    const surface = `${doc.title} ${doc.maskedText} ${doc.consumerNumber ?? ''} ${doc.referenceNumber ?? ''}`;
    if (
      containsUnmaskedAadhaar(surface) ||
      PAN_RAW_PATTERN.test(surface) ||
      PHONE_RAW_PATTERN.test(surface)
    ) {
      flaggedDocumentIds.push(doc.id);
    }
  }

  return {
    safeToExport: flaggedDocumentIds.length === 0,
    flaggedDocumentIds,
    reason:
      flaggedDocumentIds.length === 0
        ? 'Verified zero unmasked Aadhaar, PAN, or mobile numbers in export batch.'
        : `Blocked export: ${flaggedDocumentIds.length} document(s) still contain unmasked PII.`,
  };
}
