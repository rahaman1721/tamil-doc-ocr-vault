import { verifyVaultBackupIntegrity, type SignedVaultBackupEnvelope } from './backupChecksum.ts';
import { verifyZeroPiiLeakBeforeExport } from './vaultExportGuard.ts';
import type { VaultDocumentRecord } from './types.ts';

export function importVerifiedVaultBackup(rawJson: string): VaultDocumentRecord[] {
  const parsed = JSON.parse(rawJson) as SignedVaultBackupEnvelope;
  if (!parsed || parsed.schemaVersion !== 1 || !Array.isArray(parsed.documents)) {
    throw new Error('Unsupported or malformed vault backup schema.');
  }
  if (!verifyVaultBackupIntegrity(parsed)) {
    throw new Error('Vault backup SHA-256 integrity verification failed (possible tampering).');
  }
  const piiCheck = verifyZeroPiiLeakBeforeExport(parsed.documents);
  if (!piiCheck.safeToExport) {
    throw new Error(`Refusing backup containing unmasked PII: ${piiCheck.reason}`);
  }
  return parsed.documents;
}
