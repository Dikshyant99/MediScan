import Svg, { G, Line, Path, Rect } from 'react-native-svg';

import { Brand } from '@/constants/brand';

type LogoProps = {
  size?: number;
  /** `color` for light backgrounds, `onDark` for the navy splash. */
  variant?: 'color' | 'onDark';
};

/** The MediScan mark: a capsule inside scanner brackets, with a scan line. */
export function Logo({ size = 96, variant = 'color' }: LogoProps) {
  const main = variant === 'onDark' ? Brand.mint : Brand.teal;
  const capsuleHalf = variant === 'onDark' ? '#FFFFFF' : Brand.navy;

  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" accessibilityLabel="MediScan logo">
      <G fill="none" stroke={main} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M14 38V22a8 8 0 0 1 8-8h16" />
        <Path d="M82 14h16a8 8 0 0 1 8 8v16" />
        <Path d="M106 82v16a8 8 0 0 1-8 8H82" />
        <Path d="M38 106H22a8 8 0 0 1-8-8V82" />
      </G>
      <G rotation={-45} origin="60, 60">
        <Rect x={30} y={46} width={60} height={28} rx={14} fill={main} />
        <Path d="M44 46H60V74H44a14 14 0 0 1 0-28Z" fill={capsuleHalf} />
      </G>
      <Line x1={24} y1={60} x2={96} y2={60} stroke={Brand.coral} strokeWidth={4} strokeLinecap="round" />
    </Svg>
  );
}
