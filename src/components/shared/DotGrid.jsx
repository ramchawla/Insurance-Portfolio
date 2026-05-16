export function DotGrid({ style, cols = 6, rows = 4 }) {
  return (
    <svg className="dot-grid" width={cols*14} height={rows*14} style={style}>
      {Array.from({length: rows}).map((_, r) =>
        Array.from({length: cols}).map((_, c) =>
          <circle key={`${r}-${c}`} cx={c*14+4} cy={r*14+4} r="1.6" fill="currentColor"/>
        )
      )}
    </svg>
  );
}
