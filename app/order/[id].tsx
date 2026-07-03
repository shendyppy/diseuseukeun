import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar } from '@/components/app-bar';
import { Button } from '@/components/button';
import { Check, MapPin } from '@/components/icons';
import { StatusBadge } from '@/components/status-badge';
import { colors, fonts, radii, shadows } from '@/constants/theme';

type Step = {
  title: string;
  time?: string;
  state: 'done' | 'current' | 'pending';
};

const STEPS: Step[] = [
  { title: 'Menunggu Jemput', time: 'Kemarin · 19.02', state: 'done' },
  { title: 'Sudah Dijemput · Ditimbang', time: 'Hari ini · 08.22 · 4,5 kg', state: 'done' },
  { title: 'Sedang Dicuci → Disetrika', time: 'Hari ini · 12.10', state: 'done' },
  { title: 'Siap Diantar', time: 'Hari ini · 13.30', state: 'done' },
  { title: 'Dalam Pengantaran', time: 'Hari ini · 14.05 · sekarang', state: 'current' },
  { title: 'Terkirim', state: 'pending' },
  { title: 'Selesai', state: 'pending' },
];

export default function OrderDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const orderNo = id ? `#${id}` : '#DSK-2481';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AppBar title="Detail Pesanan" />

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary card */}
        <View style={styles.summary}>
          <View style={styles.summaryTop}>
            <StatusBadge status="dalam_pengantaran" />
            <Text style={styles.orderNo}>{orderNo}</Text>
          </View>
          <Text style={styles.service}>Cuci Setrika</Text>
          <Text style={styles.serviceSub}>Deterjen hypoallergenic · lipat rapi</Text>

          <View style={styles.metrics}>
            <View style={[styles.metric, { backgroundColor: colors.slate[50] }]}>
              <Text style={styles.metricLabel}>BERAT</Text>
              <Text style={styles.metricValue}>4,5 kg</Text>
            </View>
            <View style={[styles.metric, { backgroundColor: colors.teal[50] }]}>
              <Text style={[styles.metricLabel, { color: colors.teal[600] }]}>TOTAL</Text>
              <Text style={[styles.metricValue, { color: colors.teal[700] }]}>Rp 36.000</Text>
            </View>
          </View>

          <View style={styles.addressRow}>
            <MapPin size={16} color={colors.slate[400]} />
            <Text style={styles.address}>
              Jl. Boulevard Bintaro Jaya, Blok C2 No. 14, Pondok Aren, Tangsel
            </Text>
          </View>
        </View>

        {/* Timeline */}
        <Text style={styles.timelineHeading}>Riwayat Status</Text>
        <View>
          {STEPS.map((step, i) => (
            <TimelineRow key={step.title} step={step} last={i === STEPS.length - 1} />
          ))}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.ctaBar}>
        <Button
          label="Lacak Kurir"
          onPress={() => router.push('/track')}
          icon={(c) => <MapPin size={19} color={c} />}
          style={styles.cta}
        />
      </View>
    </SafeAreaView>
  );
}

function TimelineRow({ step, last }: { step: Step; last: boolean }) {
  const done = step.state === 'done';
  const current = step.state === 'current';

  return (
    <View style={styles.row}>
      <View style={styles.rail}>
        {done ? (
          <View style={styles.dotDone}>
            <Check size={11} color={colors.white} />
          </View>
        ) : current ? (
          <View style={styles.dotCurrent}>
            <View style={styles.dotCurrentInner} />
          </View>
        ) : (
          <View style={styles.dotPending} />
        )}
        {!last && (
          <View
            style={[
              styles.connector,
              { backgroundColor: done ? colors.teal[600] : colors.slate[200] },
            ]}
          />
        )}
      </View>

      <View style={styles.rowContent}>
        <Text
          style={[
            styles.stepTitle,
            current && styles.stepTitleCurrent,
            step.state === 'pending' && styles.stepTitlePending,
          ]}
        >
          {step.title}
        </Text>
        {step.time && (
          <Text style={[styles.stepTime, current && styles.stepTimeCurrent]}>{step.time}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.slate[50] },
  body: { padding: 18, paddingBottom: 28 },

  summary: {
    backgroundColor: colors.white,
    borderRadius: radii['2xl'],
    padding: 18,
    ...shadows.soft,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  orderNo: { fontFamily: fonts.monoRegular, fontSize: 12, color: colors.slate[400] },
  service: { fontFamily: fonts.extrabold, fontSize: 20, color: colors.slate[900], marginBottom: 2 },
  serviceSub: { fontFamily: fonts.medium, fontSize: 12.5, color: colors.slate[500], marginBottom: 16 },

  metrics: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  metric: { flex: 1, borderRadius: radii.md, paddingVertical: 10, paddingHorizontal: 12 },
  metricLabel: {
    fontFamily: fonts.semibold,
    fontSize: 10.5,
    color: colors.slate[400],
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  metricValue: { fontFamily: fonts.monoSemibold, fontSize: 15, color: colors.slate[900] },

  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.slate[100],
  },
  address: { flex: 1, fontFamily: fonts.medium, fontSize: 12.5, color: colors.slate[600], lineHeight: 18 },

  timelineHeading: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.slate[700],
    marginTop: 20,
    marginBottom: 14,
    marginHorizontal: 2,
  },

  row: { flexDirection: 'row', gap: 14 },
  rail: { alignItems: 'center' },
  connector: { width: 2, flex: 1, minHeight: 16 },
  dotDone: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.teal[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotCurrent: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.white,
    borderWidth: 3,
    borderColor: colors.teal[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotCurrentInner: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.teal[600] },
  dotPending: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.slate[100],
    borderWidth: 2,
    borderColor: colors.slate[200],
  },

  rowContent: { flex: 1, paddingBottom: 16 },
  stepTitle: { fontFamily: fonts.semibold, fontSize: 13.5, color: colors.slate[700] },
  stepTitleCurrent: { fontFamily: fonts.extrabold, fontSize: 14, color: colors.teal[700] },
  stepTitlePending: { fontFamily: fonts.medium, color: colors.slate[300] },
  stepTime: { fontFamily: fonts.monoRegular, fontSize: 11, color: colors.slate[400], marginTop: 2 },
  stepTimeCurrent: { color: colors.teal[600] },

  ctaBar: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 8,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.slate[100],
  },
  cta: { borderRadius: radii.xl, paddingVertical: 16 },
});
