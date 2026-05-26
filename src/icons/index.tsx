import { VFC } from "react";

interface IconProps {
  size?: number;
  style?: React.CSSProperties;
}

// Main Story: In Progress — orange circle + play triangle
export const InProgressIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#E8720C" />
    <polygon points="9,7 19,12 9,17" fill="white" />
  </svg>
);

// Main Story: Completed — green circle + checkmark
export const MainCompletedIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#27AE60" />
    <polyline
      points="5,12 10,17 19,7"
      stroke="white"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Extra Content: Not Started — grey circle + star outline
export const ExtraNotStartedIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#7F8C8D" />
    <polygon
      points="12,5.5 13.8,9.7 18.4,10.1 15.1,13 16.2,17.5 12,15.1 7.8,17.5 8.9,13 5.6,10.1 10.2,9.7"
      stroke="white"
      strokeWidth="1.3"
      fill="none"
      strokeLinejoin="round"
    />
  </svg>
);

// Extra Content: In Progress — orange circle + half-star
export const ExtraInProgressIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#E67E22" />
    {/* left half filled */}
    <path
      d="M12,5.5 L10.2,9.7 L5.6,10.1 L8.9,13 L7.8,17.5 L12,15.1 Z"
      fill="white"
    />
    {/* right half outline */}
    <path
      d="M12,5.5 L13.8,9.7 L18.4,10.1 L15.1,13 L16.2,17.5 L12,15.1 Z"
      stroke="white"
      strokeWidth="1.3"
      fill="none"
      strokeLinejoin="round"
    />
  </svg>
);

// Extra Content: Completed / Fully Completed — gold circle + filled star
export const FullyCompletedIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#F1C40F" />
    <polygon
      points="12,5.5 13.8,9.7 18.4,10.1 15.1,13 16.2,17.5 12,15.1 7.8,17.5 8.9,13 5.6,10.1 10.2,9.7"
      fill="white"
      strokeLinejoin="round"
    />
  </svg>
);

// Tag: Grindy — blue circle + sword over anvil
export const GrindyIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#2980B9" />
    {/* sword blade */}
    <line x1="9" y1="5" x2="16" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round" />
    {/* crossguard */}
    <line x1="7" y1="11" x2="12" y2="8" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    {/* anvil body */}
    <rect x="7.5" y="16.5" width="9" height="2.5" rx="1" fill="white" />
    <rect x="9" y="14.5" width="6" height="2.5" rx="0.5" fill="white" />
  </svg>
);

// Tag: Time Killer — yellow circle + left-half clock / right-half skull
export const TimeKillerIcon: VFC<IconProps> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="11" fill="#E6B800" />
    {/* left half: clock face */}
    <path d="M12,6 A6,6 0 0,0 12,18 Z" fill="none" />
    <path d="M12,6 A6,6 0 0,0 6,12 A6,6 0 0,0 12,18 L12,6 Z" fill="white" opacity="0.9" />
    <line x1="12" y1="8.5" x2="12" y2="12" stroke="#E6B800" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12" y1="12" x2="9.5" y2="13" stroke="#E6B800" strokeWidth="1.5" strokeLinecap="round" />
    {/* right half: skull */}
    <path d="M12,6 A6,6 0 0,1 18,12 A6,6 0 0,1 12,18 L12,6 Z" fill="white" opacity="0.9" />
    <circle cx="14.2" cy="10.5" r="1.1" fill="#E6B800" />
    <circle cx="16.3" cy="10.5" r="1.1" fill="#E6B800" />
    <path
      d="M13.8,13.5 L13.8,14.5 M15.2,13.5 L15.2,14.5 M16.6,13.5 L16.6,14.5 M13.8,14.5 L16.6,14.5"
      stroke="#E6B800"
      strokeWidth="1"
      strokeLinecap="round"
    />
    {/* divider */}
    <line x1="12" y1="6" x2="12" y2="18" stroke="#E6B800" strokeWidth="0.8" opacity="0.4" />
  </svg>
);
