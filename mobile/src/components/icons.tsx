import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

type IconProps = { color: ColorValue; size?: number; strokeWidth?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export function CabinetIcon({ color, size = 24, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Rect x={4} y={3} width={16} height={18} rx={2} />
      <Path d="M4 12h16M10 7.5h4M10 16.5h4" />
    </Svg>
  );
}

export function ScanIcon({ color, size = 24, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <Circle cx={12} cy={13} r={3.5} />
    </Svg>
  );
}

export function FamilyIcon({ color, size = 24, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Circle cx={9} cy={8} r={3} />
      <Path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <Path d="M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 3 3 6" />
    </Svg>
  );
}

export function BellIcon({ color, size = 24, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
      <Path d="M10 21h4" />
    </Svg>
  );
}

export function SearchIcon({ color, size = 20, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Circle cx={11} cy={11} r={7} />
      <Path d="M20 20l-4-4" />
    </Svg>
  );
}

export function WarningIcon({ color, size = 20, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Path d="M12 3l10 18H2z" />
      <Path d="M12 10v5M12 18v.5" />
    </Svg>
  );
}

export function ChevronRightIcon({ color, size = 18, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Path d="M9 5l7 7-7 7" />
    </Svg>
  );
}

export function PillIcon({ color, size = 22, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Rect x={3} y={8} width={18} height={8} rx={4} transform="rotate(-45 12 12)" />
      <Path d="M8.5 8.5l7 7" />
    </Svg>
  );
}

export function CloseIcon({ color, size = 22, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function FlashIcon({ color, size = 22, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Path d="M13 2L5 14h6l-1 8 8-12h-6z" />
    </Svg>
  );
}

export function GalleryIcon({ color, size = 20, strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color} strokeWidth={strokeWidth}>
      <Rect x={3} y={4} width={18} height={16} rx={2} />
      <Path d="M3 16l5-5 4 4 3-3 6 6" />
    </Svg>
  );
}
