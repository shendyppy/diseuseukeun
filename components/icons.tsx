/**
 * Lucide-style line icons rebuilt with react-native-svg so they match the
 * design doc exactly (the design used inline SVGs). Stroke icons inherit
 * `color`; filled icons use `color` as fill.
 */
import Svg, { Circle, Path, type SvgProps } from 'react-native-svg';

import { colors } from '@/constants/theme';

export type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
} & SvgProps;

function Stroke({ size = 24, color = colors.slate[700], strokeWidth = 2, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </Svg>
  );
}

export const ChevronLeft = (p: IconProps) => (
  <Stroke {...p}>
    <Path d="m15 18-6-6 6-6" />
  </Stroke>
);

export const MoreHorizontal = ({ size = 24, color = colors.slate[700], ...rest }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} {...rest}>
    <Circle cx="5" cy="12" r="1.7" />
    <Circle cx="12" cy="12" r="1.7" />
    <Circle cx="19" cy="12" r="1.7" />
  </Svg>
);

export const Home = (p: IconProps) => (
  <Stroke {...p}>
    <Path d="M3 10.5 12 3l9 7.5" />
    <Path d="M5 9.5V21h14V9.5" />
  </Stroke>
);

export const ListChecks = (p: IconProps) => (
  <Stroke {...p}>
    <Path d="M9 6h11" />
    <Path d="M9 12h11" />
    <Path d="M9 18h11" />
    <Circle cx="4" cy="6" r="1" />
    <Circle cx="4" cy="12" r="1" />
    <Circle cx="4" cy="18" r="1" />
  </Stroke>
);

export const User = (p: IconProps) => (
  <Stroke {...p}>
    <Circle cx="12" cy="8" r="4" />
    <Path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
  </Stroke>
);

export const MapPin = (p: IconProps) => (
  <Stroke {...p}>
    <Path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <Circle cx="12" cy="10" r="2.5" />
  </Stroke>
);

export const Check = (p: IconProps) => (
  <Stroke strokeWidth={3} {...p}>
    <Path d="m20 6-11 11-5-5" />
  </Stroke>
);

export const Search = (p: IconProps) => (
  <Stroke {...p}>
    <Circle cx="11" cy="11" r="7" />
    <Path d="m20 20-3.5-3.5" />
  </Stroke>
);

export const Phone = (p: IconProps) => (
  <Stroke {...p}>
    <Path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </Stroke>
);

export const Star = ({ size = 24, color = colors.warning, ...rest }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} {...rest}>
    <Path d="m12 2 3 6.5 7 .8-5.2 4.8L18 21l-6-3.4L6 21l1.2-6.9L2 9.3l7-.8Z" />
  </Svg>
);

export const Truck = (p: IconProps) => (
  <Stroke {...p}>
    <Circle cx="5.5" cy="17.5" r="2.5" />
    <Circle cx="18.5" cy="17.5" r="2.5" />
    <Path d="M5.5 17.5h7l3-8h3" />
    <Path d="M9 9h5l1.5 4" />
  </Stroke>
);

export const Clock = (p: IconProps) => (
  <Stroke {...p}>
    <Circle cx="12" cy="12" r="9" />
    <Path d="M12 7v5l3 2" />
  </Stroke>
);
