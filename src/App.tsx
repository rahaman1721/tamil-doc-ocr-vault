import React, { useMemo, useState } from 'react';
import { Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FileText, Search, ShieldCheck, Trash2 } from 'lucide-react-native';
import { parseExtractedDocumentText } from './core/ocrParser.ts';
import { searchRankedVaultDocuments } from './core/vaultSearchRanker.ts';
import { verifyZeroPiiLeakBeforeExport } from './core/vaultExportGuard.ts';
import { TnebEstimatorCard } from './components/TnebEstimatorCard.tsx';
import { VaultSpendInsightsCard } from './components/VaultSpendInsightsCard.tsx';
import { DueReminderBadge, ExportSafetyBanner } from './components/VaultSafetyWidgets.tsx';
import type { VaultDocumentRecord } from './core/types.ts';

const SAMPLE_OCR_SNIPPET =
  'TNPDCL Electricity Bill | Consumer No: 05-412-009-882 | Payable Amount: Rs. 1,420 | Due Date: 15/01/2027 | Aadhaar Ref: 4321 8765 1190';

export default function App() {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const [title, setTitle] = useState('TNEB Home Meter Bill');
  const [rawText, setRawText] = useState(SAMPLE_OCR_SNIPPET);
  const [searchQuery, setSearchQuery] = useState('');
  const [docs, setDocs] = useState<VaultDocumentRecord[]>([]);

  const preview = useMemo(() => parseExtractedDocumentText(rawText), [rawText]);

  const handleSave = () => {
    const item: VaultDocumentRecord = {
      id: `doc-${Date.now()}`,
      title: title.trim() || 'Civic Receipt',
      category: preview.detectedCategory,
      referenceNumber: preview.referenceNumber,
      consumerNumber: preview.consumerNumber,
      amountInr: preview.amountInr,
      dueDateIso: preview.dueDateIso,
      maskedText: preview.maskedPreviewText,
      tags: [],
      createdAt: new Date().toISOString(),
    };
    setDocs((prev) => [item, ...prev]);
  };

  const filtered = useMemo(() => searchRankedVaultDocuments(docs, searchQuery), [docs, searchQuery]);
  const exportCheck = useMemo(() => verifyZeroPiiLeakBeforeExport(docs), [docs]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView style={styles.phoneViewport} contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.brand}>{lang === 'ta' ? 'தமிழ் ஆவணப் பெட்டகம்' : 'Tamil Doc Vault'}</Text>
          <Pressable onPress={() => setLang(lang === 'en' ? 'ta' : 'en')} style={styles.langBtn}>
            <Text style={{ color: '#0F3D73', fontWeight: '800' }}>{lang === 'en' ? 'தமிழ்' : 'EN'}</Text>
          </Pressable>
        </View>

        <View style={styles.notice}>
          <ShieldCheck size={15} color="#0D9488" />
          <Text style={styles.noticeText}>
            {lang === 'ta'
              ? '100% ஆஃப்லைன் — ஆதார், PAN மற்றும் கைபேசி எண்கள் தானாகவே மறைக்கப்படும்.'
              : '100% On-Device Vault — Aadhaar, PAN & phone numbers are automatically masked before saving.'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>{lang === 'ta' ? 'ஆவணப் பெயர்' : 'Document Title'}</Text>
          <TextInput value={title} onChangeText={setTitle} style={styles.input} />

          <Text style={styles.label}>{lang === 'ta' ? 'OCR உரை / ரசீது விவரம்' : 'Scanned OCR Text / Receipt'}</Text>
          <TextInput
            value={rawText}
            onChangeText={setRawText}
            multiline
            numberOfLines={4}
            style={[styles.input, { minHeight: 86, textAlignVertical: 'top' }]}
          />

          <Text style={styles.parsedSummary}>
            Category: {preview.detectedCategory} · Consumer: {preview.consumerNumber ?? '—'} · Amount: ₹
            {preview.amountInr ?? '—'} · Due: {preview.dueDateIso ?? '—'}
          </Text>
          <Text style={styles.maskedPreview}>Masked Preview: {preview.maskedPreviewText}</Text>

          <Pressable onPress={handleSave} style={styles.saveBtn}>
            <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>
              {lang === 'ta' ? 'பாதுகாப்பாக சேமிக்கவும்' : 'Mask PII & Save to Vault'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.searchRow}>
          <Search size={15} color="#475569" />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={lang === 'ta' ? 'ஆவணங்களைத் தேடுக...' : 'Search saved documents...'}
            style={{ flex: 1, fontSize: 13.5 }}
          />
        </View>

        <TnebEstimatorCard lang={lang} />
        <VaultSpendInsightsCard docs={docs} lang={lang} />

        <ExportSafetyBanner
          docs={docs}
          safeToExport={exportCheck.safeToExport}
          reason={exportCheck.reason}
        />

        {filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                <FileText size={15} color="#0F3D73" />
                <Text style={{ fontWeight: '800', color: '#0F172A' }}>{item.title}</Text>
              </View>
              <Pressable onPress={() => setDocs((prev) => prev.filter((x) => x.id !== item.id))}>
                <Trash2 size={15} color="#DC2626" />
              </Pressable>
            </View>
            <Text style={{ fontSize: 12, color: '#0D9488', fontWeight: '700', marginTop: 4 }}>
              {item.category} {item.amountInr ? `• ₹${item.amountInr}` : ''} {item.dueDateIso ? `• Due ${item.dueDateIso}` : ''}
            </Text>
            <DueReminderBadge dueDateIso={item.dueDateIso} lang={lang} />
            <Text style={{ fontSize: 12.5, color: '#475569', marginTop: 6 }}>{item.maskedText}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F6F9', alignItems: Platform.OS === 'web' ? 'center' : 'stretch' },
  phoneViewport: { flex: 1, width: '100%', maxWidth: Platform.OS === 'web' ? 430 : undefined, backgroundColor: '#F4F6F9' },
  container: { padding: 16, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  brand: { fontSize: 20, fontWeight: '800', color: '#0F3D73' },
  langBtn: { borderWidth: 1, borderColor: '#0F3D73', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, backgroundColor: '#E6EFF8' },
  notice: { flexDirection: 'row', gap: 8, backgroundColor: '#E6F7F5', borderColor: '#0D9488', borderWidth: 1, borderRadius: 10, padding: 10, marginBottom: 12 },
  noticeText: { flex: 1, fontSize: 12, color: '#0F172A' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', padding: 14, marginBottom: 12 },
  label: { fontSize: 12, fontWeight: '700', color: '#0F172A', marginBottom: 4, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8, fontSize: 13.5, backgroundColor: '#F8FAFC' },
  parsedSummary: { fontSize: 12, fontWeight: '700', color: '#0F3D73', marginTop: 10 },
  maskedPreview: { fontSize: 12, color: '#475569', marginTop: 4 },
  saveBtn: { marginTop: 12, backgroundColor: '#0F3D73', borderRadius: 10, paddingVertical: 11, alignItems: 'center' },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
