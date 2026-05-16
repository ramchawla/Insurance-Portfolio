export function Squiggle({ style, w = 100 }) {
  return (
    <svg className="squiggle" viewBox="0 0 100 30" width={w} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={style}>
      <path d="M2 15 Q15 2, 28 15 T54 15 T80 15 T98 15"/>
    </svg>
  );
}
