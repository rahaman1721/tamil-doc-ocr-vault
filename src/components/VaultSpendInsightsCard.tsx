import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PieChart } from 'lucide-react-native';
import { summarizeCategorySpendTrend } from '../core/categorySpendTrend.ts';
import { findVaultDuplicates } from '../core/vaultDeduplicator.ts';
import type { VaultDocumentRecord } from '../core/types.ts';

export function VaultSpendInsightsCard({
  docs,
  lang,
}: {
  docs: VaultDocumentRecord[];
  lang: 'en' | 'ta';
}) {
  const trend = useMemo(() => summarizeCategorySpendTrend(docs), [docs]);
  const duplicates = useMemo(() => findVaultDuplicates(docs), [docs]);

  if (docs.length === 0) return null;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <PieChart size={15} color="#0F3D73" />
        <Text style={styles.title}>
          {lang === 'ta' ? 'வகை வாரியான செலவு & நகல் சரிபார்ப்பு' : 'Category Spend & Duplicate Radar'}
        </Text>
      </View>

      <Text style={styles.totalLine}>
        {lang === 'ta' ? 'மொத்த பதிவு செய்யப்பட்ட தொகை' : 'Tracked Utility Total'}: ₹
        {trend.grandTotalInr.toLocaleString('en-IN')} · {duplicates.length}{' '}
        {lang === 'ta' ? 'நகல் பதிவுகள்' : 'duplicate scans'}
      </Text>

      {trend.categories.slice(0, 3).map((cat) => (
        <Text key={cat.category} style={styles.rowText}>
          • {cat.category}: ₹{cat.totalInr.toLocaleString('en-IN')} ({cat.sharePercent}%) — {cat.documentCount} docs
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 12,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  title: { fontSize: 13.5, fontWeight: '800', color: '#0F3D73' },
  totalLine: { fontSize: 12, fontWeight: '700', color: '#0D9488', marginBottom: 4 },
  rowText: { fontSize: 12, color: '#334155', marginTop: 2 },
});
