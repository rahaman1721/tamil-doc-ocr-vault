# Tamil Doc OCR Vault

> **100% Offline-First Bilingual (Tamil & English) Utility & Document Vault for Bills, Tax Receipts & Civic Acknowledgements (`Expo SDK 58 + React Native 0.88 + Strict TypeScript`)**

## Features
- **Bilingual Tamil/English & Utility Parsers (`src/core/ocrParser.ts`, `propertyTaxParser.ts`, `metroWaterParser.ts`, `rationCardParser.ts`, `drivingLicenseParser.ts`, `lpgSubsidyParser.ts`, `passportPrivacyParser.ts`):** Extracts TNEB consumer IDs, Madurai property tax assessments, TWAD/CMWSSB water connections, TNPDS Smart Card categories, TN RTO Driving Licences (`TN58`/`TN59`/`TN64`), LPG PAHAL subsidies, and redacted passport expiries.
- **Automatic PII Redaction, Monthly Spend & Export Guard (`src/core/piiRedactor.ts`, `vaultExportGuard.ts`, `backupChecksum.ts`, `vaultBackupImporter.ts`, `vaultDeduplicator.ts`, `categorySpendTrend.ts`):** Masks full Aadhaar, PAN, ration card, passport, LPG ID, and `+91` mobile numbers before storage, flags duplicate scans, aggregates category share trends, and verifies zero PII leaks before export.
- **Offline Ranked Search, Due Reminders & TNEB Slab Estimator (`src/core/vaultSearchRanker.ts`, `dueDateReminder.ts`, `tnebTariff.ts`):** Fast bilingual Tanglish search, due-date urgency chips, and offline domestic 100-unit subsidy calculations.

## Quick Start

```bash
npm install
npm run typecheck
npm test
npx expo export --platform web --output-dir dist-web
```
