export interface WaterSupplyBill {
  connectionId: string | null;
  authority: 'TWAD' | 'MUNICIPAL' | 'CMWSSB';
  tariffTier: 'domestic' | 'commercial';
  amountInr: number | null;
}

export function parseWaterSupplyReceipt(rawText: string): WaterSupplyBill {
  const lower = rawText.toLowerCase();
  const connMatch = rawText.match(/(?:connection|water\s*id|குடிநீர்\s*எண்)\s*(?:no|id|#)?\s*[:\-]?\s*([A-Z0-9\-\/]{5,24})/i);
  const amtMatch = rawText.match(/(?:charges|payable|amount|₹|rs\.?)\s*[:\-]?\s*₹?\s*([0-9][0-9,]*(?:\.\d{1,2})?)/i);

  const authority: WaterSupplyBill['authority'] = /cmwssb|metrowater/.test(lower)
    ? 'CMWSSB'
    : /twad/.test(lower)
      ? 'TWAD'
      : 'MUNICIPAL';
  const tariffTier: WaterSupplyBill['tariffTier'] = /commercial/.test(lower) ? 'commercial' : 'domestic';
  const amount = amtMatch?.[1] ? Number.parseFloat(amtMatch[1].replace(/,/g, '')) : null;

  return {
    connectionId: connMatch?.[1]?.trim() ?? null,
    authority,
    tariffTier,
    amountInr: amount && Number.isFinite(amount) && amount > 0 ? amount : null,
  };
}
