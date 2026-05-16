export function Sparkle({ style, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" style={style}>
      <path d="M7 0 L8 5.5 L14 7 L8 8.5 L7 14 L6 8.5 L0 7 L6 5.5 Z"/>
    </svg>
  );
}
