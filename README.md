# Tamil Doc OCR Vault

> **100% Offline-First Bilingual (Tamil & English) Utility & Document Vault for Bills, Tax Receipts & Civic Acknowledgements (`Expo SDK 58 + React Native 0.88 + Strict TypeScript`)**

## Features
- **Bilingual Tamil/English & Utility Parsers (`src/core/ocrParser.ts`, `propertyTaxParser.ts`, `metroWaterParser.ts`, `rationCardParser.ts`, `drivingLicenseParser.ts`):** Extracts TNEB consumer IDs, Madurai property tax assessments, TWAD/CMWSSB water connections, TNPDS Smart Card categories, and TN RTO Driving Licences (`TN58`/`TN59`/`TN64`).
- **Automatic PII Redaction, Monthly Spend & Export Guard (`src/core/piiRedactor.ts`, `vaultExportGuard.ts`, `backupChecksum.ts`, `vaultBackupImporter.ts`):** Masks full Aadhaar, PAN, ration card, DL, and `+91` mobile numbers before storage, aggregates monthly spend, verifies zero PII leaks before export, and restores SHA-256 signed backups (`18/18` tests across 15 suites).
- **Offline Ranked Search, Due Reminders & TNEB Slab Estimator (`src/core/vaultSearchRanker.ts`, `dueDateReminder.ts`, `tnebTariff.ts`):** Fast bilingual Tanglish search, due-date urgency chips, and offline domestic 100-unit subsidy calculations.

## Quick Start

```bash
npm install
npm run typecheck
npm test
npx expo export --platform web --output-dir dist-web
```
