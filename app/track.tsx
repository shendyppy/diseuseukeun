import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { G, Path, Rect } from 'react-native-svg';

import { Button } from '@/components/button';
import { ChevronLeft, Phone, Star, Truck } from '@/components/icons';
import { colors, fonts, radii, shadows } from '@/constants/theme';

const ROUTE = 'M300 560 L300 460 L160 460 L160 240 L95 240';

export default function Track() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      {/* Map illustration */}
      <Svg
        style={StyleSheet.absoluteFill}
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
      >
        <Rect width={390} height={844} fill="#eaf0f0" />
        {/* parks */}
        <Rect x={-10} y={120} width={150} height={150} rx={16} fill="#dbeee2" />
        <Rect x={250} y={470} width={200} height={180} rx={16} fill="#dbeee2" />
        {/* water */}
        <Path d="M0 720 Q120 690 200 730 T390 720 L390 844 L0 844 Z" fill="#d3e6f2" />
        {/* blocks */}
        <Rect x={170} y={90} width={90} height={90} rx={8} fill="#e2e8ec" />
        <Rect x={285} y={120} width={120} height={120} rx={8} fill="#e2e8ec" />
        <Rect x={40} y={330} width={110} height={90} rx={8} fill="#e2e8ec" />
        <Rect x={190} y={300} width={90} height={120} rx={8} fill="#e2e8ec" />
        <Rect x={60} y={500} width={120} height={120} rx={8} fill="#e2e8ec" />
        {/* roads */}
        <G stroke="#cdd8db" strokeWidth={20} fill="none" strokeLinecap="round">
          <Path d="M-20 240H410" />
          <Path d="M-20 460H410" />
          <Path d="M160 -20V860" />
        </G>
        <G stroke="#f8fafc" strokeWidth={13} fill="none" strokeLinecap="round">
          <Path d="M-20 240H410" />
          <Path d="M-20 460H410" />
          <Path d="M160 -20V860" />
        </G>
        {/* route */}
        <Path d={ROUTE} fill="none" stroke={colors.teal[600]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.28} />
        <Path d={ROUTE} fill="none" stroke={colors.teal[600]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={[4, 14]} />
      </Svg>

      {/* Destination pin */}
      <View style={[styles.destPin, { left: '24.4%', top: '28.4%' }]}>
        <View style={styles.pinBody}>
          <View style={styles.pinDot} />
        </View>
      </View>
      <View style={[styles.destLabelWrap, { left: '24.4%', top: '29.5%' }]}>
        <Text style={styles.destLabel}>Rumah kamu</Text>
      </View>

      {/* Courier marker */}
      <View style={[styles.courierMarker, { left: '76.9%', top: '66.3%' }]}>
        <Truck size={22} color={colors.white} />
      </View>

      {/* Back button */}
      <Pressable
        onPress={() => router.back()}
        style={[styles.backBtn, { top: insets.top + 10 }]}
        hitSlop={8}
      >
        <ChevronLeft size={22} color={colors.slate[700]} />
      </Pressable>

      {/* ETA pill */}
      <View style={[styles.etaPill, { top: insets.top + 16 }]}>
        <View style={styles.etaDot} />
        <Text style={styles.etaText}>
          Tiba dalam <Text style={styles.etaMono}>12 menit</Text>
        </Text>
      </View>

      {/* Bottom sheet */}
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.grabber} />

        <View style={styles.sheetStatus}>
          <View style={styles.sheetStatusDot} />
          <Text style={styles.sheetStatusText}>Kurir dalam perjalanan ke lokasimu</Text>
        </View>

        <View style={styles.courierRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>foto</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.courierNameRow}>
              <Text style={styles.courierName}>Bang Rudi</Text>
              <View style={styles.ratingPill}>
                <Star size={10} color={colors.warning} />
                <Text style={styles.ratingText}>4,9</Text>
              </View>
            </View>
            <Text style={styles.vehicle}>
              Honda Beat · <Text style={styles.plate}>B 4821 KDF</Text>
            </Text>
          </View>
        </View>

        <View style={styles.sheetActions}>
          <Button
            label="Telepon"
            variant="secondary"
            icon={(c) => <Phone size={18} color={c} />}
            style={styles.actionBtn}
          />
          <Button
            label="Detail Pesanan"
            onPress={() => router.push({ pathname: '/order/[id]', params: { id: 'DSK-2481' } })}
            style={styles.actionBtn}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#eaf0f0' },

  destPin: {
    position: 'absolute',
    marginLeft: -17,
    marginTop: -34,
    alignItems: 'center',
  },
  pinBody: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderBottomRightRadius: 2,
    backgroundColor: colors.slate[900],
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.card,
  },
  pinDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.white,
    transform: [{ rotate: '-45deg' }],
  },
  destLabelWrap: { position: 'absolute', marginLeft: -44, alignItems: 'center' },
  destLabel: {
    fontFamily: fonts.bold,
    fontSize: 10.5,
    color: colors.slate[900],
    backgroundColor: colors.white,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 7,
    overflow: 'hidden',
    ...shadows.soft,
  },

  courierMarker: {
    position: 'absolute',
    marginLeft: -22,
    marginTop: -22,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.teal[600],
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.primary,
  },

  backBtn: {
    position: 'absolute',
    left: 18,
    width: 42,
    height: 42,
    borderRadius: radii.lg,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.soft,
  },
  etaPill: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.slate[900],
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: radii.pill,
    ...shadows.card,
  },
  etaDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.teal[400] },
  etaText: { fontFamily: fonts.bold, fontSize: 13, color: colors.white },
  etaMono: { fontFamily: fonts.monoSemibold, fontSize: 13, color: colors.white },

  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.card,
    borderTopRightRadius: radii.card,
    paddingHorizontal: 20,
    paddingTop: 12,
    ...shadows.card,
  },
  grabber: {
    width: 40,
    height: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.slate[200],
    alignSelf: 'center',
    marginBottom: 18,
  },
  sheetStatus: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  sheetStatusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.info },
  sheetStatusText: { fontFamily: fonts.semibold, fontSize: 12.5, color: '#0369a1' },

  courierRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radii.xl,
    backgroundColor: colors.slate[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.monoRegular, fontSize: 8, color: colors.slate[400] },
  courierNameRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  courierName: { fontFamily: fonts.bold, fontSize: 16, color: colors.slate[900] },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: '#fef3c7',
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: radii.pill,
  },
  ratingText: { fontFamily: fonts.semibold, fontSize: 11.5, color: '#b45309' },
  vehicle: { fontFamily: fonts.medium, fontSize: 12.5, color: colors.slate[500], marginTop: 2 },
  plate: { fontFamily: fonts.monoRegular, fontSize: 12.5, color: colors.slate[500] },

  sheetActions: { flexDirection: 'row', gap: 12, marginTop: 18 },
  actionBtn: { flex: 1, borderRadius: radii.xl, paddingVertical: 14 },
});
