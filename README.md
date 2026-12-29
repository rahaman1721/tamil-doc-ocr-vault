# Tamil Doc OCR Vault

> **100% Offline-First Bilingual (Tamil & English) Utility & Document Vault for Bills, Tax Receipts & Civic Acknowledgements (`Expo SDK 58 + React Native 0.88 + Strict TypeScript`)**

## Features
- **Bilingual Tamil/English OCR Parser (`src/core/ocrParser.ts`):** Extracts consumer numbers (`TNEB` / `TNPDCL`), municipal receipt IDs (`Madurai Corporation`), INR totals, and due dates cleanly.
- **Automatic PII Redaction (`src/core/piiRedactor.ts`):** Masks full Aadhaar, PAN, and `+91` mobile numbers before storing previews or generating JSON backups.
- **Offline-First Search & Category Vault (`src/core/vaultStore.ts`):** Fast local search by receipt ID, consumer ID, or Tamil/English keywords.

## Quick Start

```bash
npm install
npm run typecheck
npm test
npx expo export --platform web --output-dir dist-web
```
