import { parseExtractedDocumentText } from './ocrParser.ts';
import type { DocumentCategory, VaultDocumentRecord } from './types.ts';

export interface StorageDriver {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

const VAULT_KEY = 'tamil_doc_ocr_vault_records_v1';

export function createInMemoryVaultDriver(): StorageDriver {
  const mem = new Map<string, string>();
  return {
    async getItem(k) {
      return mem.get(k) ?? null;
    },
    async setItem(k, v) {
      mem.set(k, v);
    },
  };
}

export class DocumentVaultService {
  private readonly driver: StorageDriver;

  constructor(driver: StorageDriver) {
    this.driver = driver;
  }

  async list(): Promise<VaultDocumentRecord[]> {
    const raw = await this.driver.getItem(VAULT_KEY);
    if (!raw) return [];
    try {
      const data = JSON.parse(raw);
      return Array.isArray(data) ? (data as VaultDocumentRecord[]) : [];
    } catch {
      return [];
    }
  }

  async addFromRawText(params: {
    title: string;
    rawText: string;
    tags?: string[];
  }): Promise<VaultDocumentRecord> {
    const parsed = parseExtractedDocumentText(params.rawText);
    const record: VaultDocumentRecord = {
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: params.title.trim() || 'Scanned Document',
      category: parsed.detectedCategory,
      referenceNumber: parsed.referenceNumber,
      consumerNumber: parsed.consumerNumber,
      amountInr: parsed.amountInr,
      dueDateIso: parsed.dueDateIso,
      maskedText: parsed.maskedPreviewText,
      tags: params.tags ?? [],
      createdAt: new Date().toISOString(),
    };

    const existing = await this.list();
    await this.driver.setItem(VAULT_KEY, JSON.stringify([record, ...existing]));
    return record;
  }

  async search(query: string, category?: DocumentCategory | 'all'): Promise<VaultDocumentRecord[]> {
    const all = await this.list();
    const q = query.trim().toLowerCase();
    return all.filter((item) => {
      if (category && category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.maskedText.toLowerCase().includes(q) ||
        (item.referenceNumber?.toLowerCase().includes(q) ?? false) ||
        (item.consumerNumber?.toLowerCase().includes(q) ?? false)
      );
    });
  }

  async remove(id: string): Promise<void> {
    const all = await this.list();
    await this.driver.setItem(VAULT_KEY, JSON.stringify(all.filter((d) => d.id !== id)));
  }

  async exportRedactedJson(): Promise<string> {
    const all = await this.list();
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        privacyNote: 'All Aadhaar, PAN & phone identifiers masked locally before export.',
        count: all.length,
        documents: all,
      },
      null,
      2,
    );
  }
}
