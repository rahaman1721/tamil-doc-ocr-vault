export type DocumentCategory =
  | 'tneb_eb_bill'
  | 'corp_tax_receipt'
  | 'civic_grievance_ack'
  | 'identity_masked'
  | 'warranty_invoice';

export interface ParsedDocumentMetadata {
  detectedCategory: DocumentCategory;
  referenceNumber: string | null;
  consumerNumber: string | null;
  amountInr: number | null;
  dueDateIso: string | null;
  maskedPreviewText: string;
}

export interface VaultDocumentRecord {
  id: string;
  title: string;
  category: DocumentCategory;
  referenceNumber: string | null;
  consumerNumber: string | null;
  amountInr: number | null;
  dueDateIso: string | null;
  maskedText: string;
  tags: string[];
  createdAt: string;
}
