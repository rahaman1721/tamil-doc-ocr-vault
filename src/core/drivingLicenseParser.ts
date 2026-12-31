export interface DrivingLicenceMetadata {
  rtoCode: string | null;
  isMaduraiRto: boolean;
  maskedLicenceNumber: string | null;
  validTillIso: string | null;
}

const MADURAI_RTOS = new Set(['TN58', 'TN59', 'TN64']);

export function parseTnDrivingLicence(rawText: string): DrivingLicenceMetadata {
  const match = rawText.toUpperCase().match(/\b(TN\d{2})[\s\-]?(\d{4})(\d{7})\b/);
  const rtoCode = match?.[1] ?? null;
  const maskedLicenceNumber = match ? `${match[1]}-XXXX-${match[3]!.slice(-4)}` : null;

  const validMatch = rawText.match(/(?:valid\s*till|expiry|exp)\s*[:\-]?\s*(\d{2})[\/\-](\d{2})[\/\-](20\d{2})/i);
  const validTillIso = validMatch ? `${validMatch[3]}-${validMatch[2]}-${validMatch[1]}` : null;

  return {
    rtoCode,
    isMaduraiRto: Boolean(rtoCode && MADURAI_RTOS.has(rtoCode)),
    maskedLicenceNumber,
    validTillIso,
  };
}
