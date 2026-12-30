import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Clock } from 'lucide-react-native';
import { evaluateDueDateStatus } from '../core/dueDateReminder.ts';
import type { VaultDocumentRecord } from '../core/types.ts';

export function DueReminderBadge({
  dueDateIso,
  lang,
}: {
  dueDateIso: string | null;
  lang: 'en' | 'ta';
}) {
  const status = useMemo(
    () => evaluateDueDateStatus(dueDateIso, new Date().toISOString().slice(0, 10)),
    [dueDateIso],
  );
  if (status.urgency === 'none') return null;

  const palette =
    status.urgency === 'overdue'
      ? { bg: '#FEE2E2', border: '#DC2626', text: '#991B1B' }
      : status.urgency === 'due_soon'
        ? { bg: '#FEF3C7', border: '#D97706', text: '#92400E' }
        : { bg: '#E6F7F5', border: '#0D9488', text: '#0F766E' };

  return (
    <View style={[styles.chip, { backgroundColor: palette.bg, borderColor: palette.border }]}>
      <Clock size={12} color={palette.text} />
      <Text style={{ fontSize: 11.5, fontWeight: '700', color: palette.text }}>
        {lang === 'ta' ? status.labelTa : status.labelEn}
      </Text>
    </View>
  );
}

export function ExportSafetyBanner({
  docs,
  safeToExport,
  reason,
}: {
  docs: VaultDocumentRecord[];
  safeToExport: boolean;
  reason: string;
}) {
  if (docs.length === 0) return null;
  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: safeToExport ? '#EFF6FF' : '#FEF2F2',
          borderColor: safeToExport ? '#1D4ED8' : '#DC2626',
        },
      ]}
    >
      <Text style={{ fontSize: 12, fontWeight: '700', color: safeToExport ? '#1E3A8A' : '#991B1B' }}>
        Backup Guard ({docs.length} docs): {reason}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  banner: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
});
