import type { VaultDocumentRecord } from './types.ts';

export interface DuplicatePair {
  primaryId: string;
  duplicateId: string;
  reason: string;
}

/**
 * Identifies likely duplicate document scans across category + identifier + INR amount
 * without mutating or deleting stored records automatically.
 */
export function findVaultDuplicates(records: VaultDocumentRecord[]): DuplicatePair[] {
  const seenByKey = new Map<string, VaultDocumentRecord>();
  const duplicates: DuplicatePair[] = [];

  for (const rec of records) {
    const idToken = (rec.consumerNumber ?? rec.referenceNumber ?? '').trim().toUpperCase();
    if (!idToken) continue;
    const amtKey = rec.amountInr !== null ? rec.amountInr.toFixed(2) : 'NONE';
    const key = `${rec.category}::${idToken}::${amtKey}`;

    const existing = seenByKey.get(key);
    if (existing) {
      duplicates.push({
        primaryId: existing.id,
        duplicateId: rec.id,
        reason: `Matches ${rec.category} identifier ${idToken} with amount INR ${amtKey}`,
      });
    } else {
      seenByKey.set(key, rec);
    }
  }

  return duplicates;
}
