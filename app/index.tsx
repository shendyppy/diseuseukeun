import { type Href, router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChevronLeft, ListChecks, MapPin, Truck } from '@/components/icons';
import { colors, fonts, radii, shadows } from '@/constants/theme';

type Hero = {
  tag: string;
  title: string;
  subtitle: string;
  href: Href;
  icon: React.ReactNode;
  tint: string;
};

const HEROES: Hero[] = [
  {
    tag: 'HERO 1',
    title: 'Detail Pesanan',
    subtitle: 'Ringkasan + timeline status pesanan',
    href: { pathname: '/order/[id]', params: { id: 'DSK-2481' } },
    icon: <ListChecks size={22} color={colors.teal[600]} />,
    tint: colors.teal[50],
  },
  {
    tag: 'HERO 2',
    title: 'Live Tracking',
    subtitle: 'Peta kurir, ETA, dan bottom sheet',
    href: '/track',
    icon: <MapPin size={22} color={colors.teal[600]} />,
    tint: colors.teal[50],
  },
  {
    tag: 'HERO 3',
    title: 'Daftar Tugas · Mode Kurir',
    subtitle: 'Tugas jemput & antar untuk kurir',
    href: '/courier',
    icon: <Truck size={22} color={colors.teal[600]} />,
    tint: colors.teal[50],
  },
];

export default function Home() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Brand header */}
        <View style={styles.brandRow}>
          <View style={styles.logoMark}>
            <View style={styles.logoDot} />
          </View>
          <Text style={styles.wordmark}>
            DiSeuseuh<Text style={{ color: colors.teal[600] }}>Keun</Text>
          </Text>
          <View style={styles.phaseChip}>
            <Text style={styles.phaseChipText}>Phase 1 · Design</Text>
          </View>
        </View>

        <Text style={styles.h1}>Tiga layar utama</Text>
        <Text style={styles.lead}>
          Sistem desain teal + slate dengan tipografi Plus Jakarta Sans. Pilih salah satu layar
          untuk melihat hasilnya.
        </Text>

        <View style={styles.list}>
          {HEROES.map((hero) => (
            <Pressable
              key={hero.tag}
              onPress={() => router.push(hero.href)}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View style={[styles.cardIcon, { backgroundColor: hero.tint }]}>{hero.icon}</View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTag}>{hero.tag}</Text>
                <Text style={styles.cardTitle}>{hero.title}</Text>
                <Text style={styles.cardSub}>{hero.subtitle}</Text>
              </View>
              <View style={styles.chevron}>
                <ChevronLeft size={20} color={colors.slate[400]} style={styles.chevronFlip} />
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  body: { padding: 24, paddingTop: 12 },

  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 24 },
  logoMark: {
    width: 26,
    height: 26,
    borderRadius: radii.sm,
    backgroundColor: colors.teal[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.white },
  wordmark: { fontFamily: fonts.extrabold, fontSize: 19, color: colors.slate[900], letterSpacing: -0.4 },
  phaseChip: {
    marginLeft: 4,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.slate[200],
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: radii.sm,
  },
  phaseChipText: { fontFamily: fonts.monoMedium, fontSize: 11, color: colors.slate[500] },

  h1: { fontFamily: fonts.extrabold, fontSize: 28, color: colors.slate[900], letterSpacing: -0.84, marginBottom: 8 },
  lead: { fontFamily: fonts.medium, fontSize: 14.5, color: colors.slate[600], lineHeight: 22, marginBottom: 24 },

  list: { gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.white,
    borderRadius: radii['2xl'],
    padding: 16,
    ...shadows.soft,
  },
  cardPressed: { opacity: 0.9 },
  cardIcon: {
    width: 46,
    height: 46,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTag: { fontFamily: fonts.monoMedium, fontSize: 10.5, color: colors.slate[400], letterSpacing: 0.4 },
  cardTitle: { fontFamily: fonts.bold, fontSize: 15.5, color: colors.slate[900], marginTop: 2 },
  cardSub: { fontFamily: fonts.medium, fontSize: 12.5, color: colors.slate[500], marginTop: 2 },
  chevron: { transform: [{ rotate: '180deg' }] },
  chevronFlip: {},
});
