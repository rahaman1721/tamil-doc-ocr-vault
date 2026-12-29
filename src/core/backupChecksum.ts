import { createHash } from 'node:crypto';
import type { VaultDocumentRecord } from './types.ts';

export interface SignedVaultBackupEnvelope {
  schemaVersion: 1;
  exportedAt: string;
  count: number;
  sha256: string;
  documents: VaultDocumentRecord[];
}

export function createVerifiedVaultBackup(documents: VaultDocumentRecord[]): SignedVaultBackupEnvelope {
  const canonicalPayload = JSON.stringify(documents);
  const sha256 = createHash('sha256').update(canonicalPayload, 'utf8').digest('hex');

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: documents.length,
    sha256,
    documents,
  };
}

export function verifyVaultBackupIntegrity(envelope: SignedVaultBackupEnvelope): boolean {
  const expected = createHash('sha256').update(JSON.stringify(envelope.documents), 'utf8').digest('hex');
  return expected === envelope.sha256 && envelope.count === envelope.documents.length;
}
