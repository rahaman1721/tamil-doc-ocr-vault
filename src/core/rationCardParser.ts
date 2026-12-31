export interface RationCardMetadata {
  cardNumberMasked: string | null;
  cardCategory: 'PHH' | 'NPHH' | 'AAY' | 'OTHER';
  isTamilNaduCivilSupplies: boolean;
}

export function parseTamilRationCard(rawText: string): RationCardMetadata {
  const normalized = rawText.trim();
  const isTn = /tnpds|civil\s*supplies|தமிழ்நாடு\s*நுகர்பொருள்|குடும்ப\s*அட்டை/i.test(normalized);
  const category: RationCardMetadata['cardCategory'] = /\bAAY\b/i.test(normalized)
    ? 'AAY'
    : /\bNPHH\b/i.test(normalized)
      ? 'NPHH'
      : /\bPHH\b/i.test(normalized)
        ? 'PHH'
        : 'OTHER';

  const cardMatch = normalized.match(/\b(\d{12})\b/);
  const cardNumberMasked = cardMatch?.[1] ? `XXXX-XXXX-${cardMatch[1].slice(-4)}` : null;

  return {
    cardNumberMasked,
    cardCategory: category,
    isTamilNaduCivilSupplies: isTn,
  };
}
