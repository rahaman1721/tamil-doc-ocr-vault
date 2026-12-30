# Tamil Doc OCR Vault

> **100% Offline-First Bilingual (Tamil & English) Utility & Document Vault for Bills, Tax Receipts & Civic Acknowledgements (`Expo SDK 58 + React Native 0.88 + Strict TypeScript`)**

## Features
- **Bilingual Tamil/English & Utility Parsers (`src/core/ocrParser.ts`, `propertyTaxParser.ts`, `metroWaterParser.ts`):** Extracts consumer numbers (`TNEB` / `TNPDCL`), Madurai property tax assessments, TWAD/CMWSSB water connections, INR totals, and due dates cleanly.
- **Automatic PII Redaction & Export Guard (`src/core/piiRedactor.ts`, `vaultExportGuard.ts`, `backupChecksum.ts`):** Masks full Aadhaar, PAN, and `+91` mobile numbers before storage, verifies zero PII leaks before export, and signs SHA-256 backups (`14/14` tests across 11 suites).
- **Offline Ranked Search, Due Reminders & TNEB Slab Estimator (`src/core/vaultSearchRanker.ts`, `dueDateReminder.ts`, `tnebTariff.ts`):** Fast bilingual Tanglish search, due-date urgency chips, and offline domestic 100-unit subsidy calculations.

## Quick Start

```bash
npm install
npm run typecheck
npm test
npx expo export --platform web --output-dir dist-web
```
