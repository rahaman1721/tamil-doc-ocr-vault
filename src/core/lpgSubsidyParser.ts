import { maskSensitiveDocumentIds } from './piiRedactor.ts';

export interface LpgSubsidyParseResult {
  matched: boolean;
  provider: 'Indane' | 'BharatGas' | 'HP Gas' | 'Unknown';
  maskedLpgId: string | null;
  subsidyCreditInr: number | null;
  billAmountInr: number | null;
  maskedSummary: string;
}

/**
 * Parses Indian LPG cylinder refill receipts and PAHAL subsidy credit SMS/PDF text
 * while masking consumer IDs and phone numbers prior to storage.
 */
export function parseLpgSubsidyReceipt(rawText: string): LpgSubsidyParseResult {
  const upper = rawText.toUpperCase();
  const isLpg = /\b(LPG|INDANE|BHARATGAS|HP GAS|CYLINDER|PAHAL|DBT)\b/.test(upper);
  if (!isLpg) {
    return {
      matched: false,
      provider: 'Unknown',
      maskedLpgId: null,
      subsidyCreditInr: null,
      billAmountInr: null,
      maskedSummary: maskSensitiveDocumentIds(rawText),
    };
  }

  let provider: LpgSubsidyParseResult['provider'] = 'Unknown';
  if (upper.includes('INDANE')) provider = 'Indane';
  else if (upper.includes('BHARAT')) provider = 'BharatGas';
  else if (upper.includes('HP GAS') || upper.includes('HPCL')) provider = 'HP Gas';

  const idMatch = rawText.match(/(?:LPG\s*ID|Consumer\s*(?:No|ID))[:\s#-]*(\d{10,17})/i);
  const rawId = idMatch?.[1] ?? null;
  const maskedLpgId = rawId ? `${'*'.repeat(Math.max(4, rawId.length - 4))}${rawId.slice(-4)}` : null;

  const subsidyMatch = rawText.match(/(?:Subsidy|DBT|PAHAL)\s*(?:Credited|Amount|Rs\.?|INR)?[:\s₹-]*(?:Rs\.?|INR|₹)?\s*(\d+(?:\.\d{1,2})?)/i);
  const billMatch = rawText.match(/(?:Refill|Cash\s*Memo|Total|Amount)\s*(?:Paid|Due|Rs\.?|INR)?[:\s₹-]*(?:Rs\.?|INR|₹)?\s*(\d{3,5}(?:\.\d{1,2})?)/i);

  const subsidyCreditInr = subsidyMatch?.[1] ? Number.parseFloat(subsidyMatch[1]) : null;
  const billAmountInr = billMatch?.[1] ? Number.parseFloat(billMatch[1]) : null;

  const safeText = rawId ? rawText.replace(rawId, maskedLpgId!) : rawText;

  return {
    matched: true,
    provider,
    maskedLpgId,
    subsidyCreditInr,
    billAmountInr,
    maskedSummary: maskSensitiveDocumentIds(safeText),
  };
}
