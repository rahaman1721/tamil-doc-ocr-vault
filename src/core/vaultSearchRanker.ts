import type { VaultDocumentRecord } from './types.ts';

const DOC_SYNONYMS: Record<string, string[]> = {
  current: ['tneb', 'tnpdcl', 'electricity', 'eb', 'மின்சார', 'மின்'],
  thanni: ['water', 'twad', 'cmwssb', 'குடிநீர்'],
  vari: ['tax', 'property', 'corporation', 'வரி'],
};

export function searchRankedVaultDocuments(
  docs: VaultDocumentRecord[],
  rawQuery: string,
): VaultDocumentRecord[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return docs;

  const words = q.split(/\s+/).filter(Boolean);
  const expanded = new Set<string>(words);
  for (const w of words) {
    for (const [k, aliases] of Object.entries(DOC_SYNONYMS)) {
      if (w.includes(k) || aliases.some((a) => a === w)) {
        expanded.add(k);
        aliases.forEach((a) => expanded.add(a));
      }
    }
  }

  return docs
    .map((doc) => {
      const text = `${doc.title} ${doc.category} ${doc.consumerNumber ?? ''} ${doc.referenceNumber ?? ''} ${doc.maskedText}`.toLowerCase();
      let score = 0;
      for (const term of expanded) {
        if (text.includes(term)) score += doc.title.toLowerCase().includes(term) ? 2 : 1;
      }
      return { doc, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.doc);
}
