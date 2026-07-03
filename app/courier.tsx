import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Clock, ListChecks, MapPin, User } from '@/components/icons';
import { colors, fonts, radii, shadows } from '@/constants/theme';

type Task = {
  window: string;
  service: string;
  name: string;
  address: string;
  action: 'primary' | 'secondary' | 'none';
};

const PICKUPS: Task[] = [
  {
    window: '09.00–11.00',
    service: 'Cuci Setrika',
    name: 'Dita Anggraini',
    address: 'Jl. Boulevard Bintaro Jaya C2/14, Pondok Aren',
    action: 'primary',
  },
  {
    window: '10.00–12.00',
    service: 'Cuci Kering',
    name: 'Bagus Prakoso',
    address: 'Cluster Emerald B3/8, Bintaro Sektor 9',
    action: 'secondary',
  },
  {
    window: '11.00–13.00',
    service: 'Setrika Saja',
    name: 'Siti Rahmawati',
    address: 'Apartemen Serpong Garden, Tower A/1204',
    action: 'none',
  },
];

export default function Courier() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Dark courier-mode header */}
      <View style={[styles.header, { paddingTop: insets.top + 6 }]}>
        <View style={styles.headerTop}>
          <View style={{ flex: 1 }}>
            <View style={styles.modePill}>
              <Text style={styles.modePillText}>MODE KURIR</Text>
            </View>
            <Text style={styles.headerTitle}>Tugas Hari Ini</Text>
            <Text style={styles.headerSub}>Rabu, 2 Juli · Bang Rudi</Text>
          </View>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>foto</Text>
          </View>
        </View>

        <View style={styles.summaryStrip}>
          <SummaryStat value="3" label="Jemput" />
          <SummaryStat value="2" label="Antar" />
          <SummaryStat value="1" label="Selesai" accent />
        </View>
      </View>

      {/* Task body */}
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Jemput</Text>
          <View style={styles.sectionCount}>
            <Text style={styles.sectionCountText}>3</Text>
          </View>
        </View>

        {PICKUPS.map((task) => (
          <TaskCard key={task.name} task={task} />
        ))}
      </ScrollView>

      {/* Courier tab bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <TabItem icon={<ListChecks size={22} color={colors.teal[600]} />} label="Tugas" active />
        <TabItem icon={<Clock size={22} color={colors.slate[400]} />} label="Riwayat" />
        <TabItem icon={<User size={22} color={colors.slate[400]} />} label="Profil" />
      </View>
    </View>
  );
}

function SummaryStat({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, accent && { color: colors.teal[300] }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function TaskCard({ task }: { task: Task }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Text style={styles.window}>{task.window}</Text>
        <View style={styles.servicePill}>
          <Text style={styles.servicePillText}>{task.service}</Text>
        </View>
      </View>
      <Text style={styles.cardName}>{task.name}</Text>
      <View style={styles.addressRow}>
        <MapPin size={14} color={colors.slate[400]} />
        <Text style={styles.address}>{task.address}</Text>
      </View>
      {task.action !== 'none' && (
        <Button
          label="Mulai Jemput"
          variant={task.action}
          style={styles.cardBtn}
        />
      )}
    </View>
  );
}

function TabItem({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <View style={styles.tabItem}>
      {icon}
      <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.slate[100] },

  header: {
    backgroundColor: colors.teal[900],
    paddingBottom: 20,
    paddingHorizontal: 22,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(94,234,212,0.14)',
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: radii.pill,
    marginBottom: 6,
  },
  modePillText: {
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 0.8,
    color: colors.teal[300],
  },
  headerTitle: { fontFamily: fonts.extrabold, fontSize: 22, color: colors.white, letterSpacing: -0.4 },
  headerSub: { fontFamily: fonts.medium, fontSize: 12.5, color: colors.teal[200], marginTop: 2 },
  headerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: colors.teal[700],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  headerAvatarText: { fontFamily: fonts.monoRegular, fontSize: 8, color: colors.teal[200] },

  summaryStrip: { flexDirection: 'row', gap: 10, marginTop: 16 },
  stat: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radii.lg,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  statValue: { fontFamily: fonts.monoSemibold, fontSize: 20, color: colors.white },
  statLabel: { fontFamily: fonts.medium, fontSize: 11.5, color: colors.teal[200] },

  body: { padding: 18, paddingBottom: 28 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionTitle: { fontFamily: fonts.extrabold, fontSize: 13, color: colors.slate[900] },
  sectionCount: {
    backgroundColor: colors.teal[600],
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: radii.pill,
  },
  sectionCountText: { fontFamily: fonts.monoSemibold, fontSize: 11, color: colors.white },

  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    ...shadows.soft,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  window: {
    fontFamily: fonts.monoSemibold,
    fontSize: 12,
    color: colors.teal[700],
    backgroundColor: colors.teal[50],
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radii.sm,
    overflow: 'hidden',
  },
  servicePill: {
    backgroundColor: colors.slate[100],
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radii.pill,
  },
  servicePillText: { fontFamily: fonts.semibold, fontSize: 11.5, color: colors.slate[600] },
  cardName: { fontFamily: fonts.bold, fontSize: 15.5, color: colors.slate[900], marginBottom: 3 },
  addressRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 7 },
  address: { flex: 1, fontFamily: fonts.medium, fontSize: 12.5, color: colors.slate[500], lineHeight: 18 },
  cardBtn: { marginTop: 14, borderRadius: 13, paddingVertical: 13 },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.slate[200],
    paddingTop: 10,
  },
  tabItem: { alignItems: 'center', gap: 4 },
  tabLabel: { fontFamily: fonts.medium, fontSize: 10, color: colors.slate[400] },
  tabLabelActive: { fontFamily: fonts.bold, color: colors.teal[600] },
});
