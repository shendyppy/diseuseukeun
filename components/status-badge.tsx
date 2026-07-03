import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { fonts, radii, statusBadge, type OrderStatus } from '@/constants/theme';

type Props = {
  status: OrderStatus;
  /** Override the label (e.g. combined "Sudah Dijemput · Ditimbang"). */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

/** Pill badge — one visual per PRD R3 order state. */
export function StatusBadge({ status, label, style }: Props) {
  const s = statusBadge[status];
  return (
    <View style={[styles.pill, { backgroundColor: s.bg }, style]}>
      <Text style={[styles.text, { color: s.fg }]}>{label ?? s.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: radii.pill,
  },
  text: {
    fontFamily: fonts.semibold,
    fontSize: 12,
  },
});
