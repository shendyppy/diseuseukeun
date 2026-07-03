import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, radii, shadows } from '@/constants/theme';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: (color: string) => React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const fg: Record<Variant, string> = {
  primary: colors.white,
  secondary: colors.teal[700],
  ghost: colors.teal[600],
};

/** Core action button — primary / secondary / ghost per the Komponen inti panel. */
export function Button({ label, onPress, variant = 'primary', icon, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        variant === 'primary' && shadows.primary,
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.row}>
        {icon?.(fg[variant])}
        <Text style={[styles.label, { color: fg[variant] }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.lg,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  primary: {
    backgroundColor: colors.teal[600],
  },
  secondary: {
    backgroundColor: colors.teal[50],
    borderWidth: 1.5,
    borderColor: colors.teal[200],
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 14.5,
  },
});
