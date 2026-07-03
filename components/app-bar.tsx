import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';
import { ChevronLeft, MoreHorizontal } from './icons';

type Props = {
  title: string;
  onBack?: () => void;
  onMore?: () => void;
};

/** Top app bar — back chevron, centered-left title, overflow menu. */
export function AppBar({ title, onBack, onMore }: Props) {
  return (
    <View style={styles.bar}>
      <Pressable hitSlop={10} onPress={onBack ?? (() => router.back())}>
        <ChevronLeft size={22} color={colors.slate[700]} />
      </Pressable>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <Pressable hitSlop={10} onPress={onMore}>
        <MoreHorizontal size={22} color={colors.slate[700]} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.slate[100],
  },
  title: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.slate[900],
  },
});
