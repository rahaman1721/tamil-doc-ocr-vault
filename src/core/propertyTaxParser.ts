export interface PropertyTaxReceipt {
  assessmentNumber: string | null;
  wardNumber: number | null;
  halfYearLabel: string | null;
  payableInr: number | null;
  isMaduraiCorporation: boolean;
}

export function parsePropertyTaxReceipt(rawText: string): PropertyTaxReceipt {
  const normalized = rawText.trim();
  const assessMatch = normalized.match(/(?:assessment|assmt|வரி\s*எண்)\s*(?:no|id|#)?\s*[:\-]?\s*([A-Z0-9\-\/]{5,24})/i);
  const wardMatch = normalized.match(/\bward\s*(?:no)?\s*[:\-]?\s*(\d{1,3})\b/i);
  const halfMatch = normalized.match(/\b(H[12]\s*20\d{2}(?:\-\d{2})?|20\d{2}\-\d{2})\b/i);
  const amtMatch = normalized.match(/(?:tax|total|payable|amount|₹|rs\.?)\s*[:\-]?\s*₹?\s*([0-9][0-9,]*(?:\.\d{1,2})?)/i);

  const wardNum = wardMatch?.[1] ? Number.parseInt(wardMatch[1], 10) : null;
  const amt = amtMatch?.[1] ? Number.parseFloat(amtMatch[1].replace(/,/g, '')) : null;

  return {
    assessmentNumber: assessMatch?.[1]?.trim() ?? null,
    wardNumber: wardNum && wardNum >= 1 && wardNum <= 200 ? wardNum : null,
    halfYearLabel: halfMatch?.[1]?.trim() ?? null,
    payableInr: amt && Number.isFinite(amt) && amt > 0 ? amt : null,
    isMaduraiCorporation: /madurai\s*corporation|மதுரை\s*மாநகராட்சி/i.test(normalized),
  };
}
