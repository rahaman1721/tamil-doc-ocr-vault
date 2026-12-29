import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Zap } from 'lucide-react-native';
import { estimateDomesticTnebBill } from '../core/tnebTariff.ts';

export function TnebEstimatorCard({ lang }: { lang: 'en' | 'ta' }) {
  const [unitsInput, setUnitsInput] = useState('280');

  const estimate = useMemo(() => {
    const parsed = Number.parseFloat(unitsInput);
    if (!Number.isFinite(parsed) || parsed < 0) return null;
    return estimateDomesticTnebBill(Math.min(parsed, 10_000));
  }, [unitsInput]);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Zap size={15} color="#D97706" />
        <Text style={styles.title}>
          {lang === 'ta' ? 'TNEB மின் கட்டண கணிப்பான் (100 யூனிட் இலவசம்)' : 'TNEB Domestic Slab Estimator (Offline)'}
        </Text>
      </View>

      <TextInput
        value={unitsInput}
        onChangeText={setUnitsInput}
        keyboardType="numeric"
        placeholder="Bi-monthly units (e.g. 280)"
        style={styles.input}
      />

      {estimate ? (
        <View style={{ marginTop: 8 }}>
          <Text style={styles.resultLine}>
            {lang === 'ta' ? 'மதிப்பீட்டுத் தொகை' : 'Estimated Energy Charge'}: ₹{estimate.estimatedEnergyChargeInr} (
            {estimate.freeSubsidyUnits} {lang === 'ta' ? 'இலவச யூனிட்' : 'free subsidy units'})
          </Text>
          {estimate.slabBreakdown.map((slab) => (
            <Text key={slab.slabLabel} style={styles.slabLine}>
              • {slab.slabLabel}: {slab.units}u × ₹{slab.rateInr} = ₹{slab.costInr}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={styles.errorText}>Enter a non-negative bi-monthly unit count.</Text>
      )}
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
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  title: { fontSize: 13.5, fontWeight: '800', color: '#0F172A', flex: 1 },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 13.5,
    backgroundColor: '#F8FAFC',
  },
  resultLine: { fontSize: 13, fontWeight: '800', color: '#0F3D73', marginBottom: 4 },
  slabLine: { fontSize: 12, color: '#475569', marginTop: 2 },
  errorText: { fontSize: 12, color: '#DC2626', marginTop: 6 },
});
