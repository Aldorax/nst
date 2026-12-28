export function DisciplineMark({ slug }: { slug: string }) {
  return (
    <svg
      className="discipline-mark"
      viewBox="0 0 32 32"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {slug === "branding" &&
        [0, 45, 90, 135].map((a) => (
          <ellipse
            key={a}
            transform={`rotate(${a} 16 16)`}
            cx="16"
            cy="16"
            rx="6"
            ry="14"
          />
        ))}
      {slug === "development" && (
        <path d="M11 7 2 16l9 9M21 7l9 9-9 9M19 3 13 29" strokeWidth="2" />
      )}
      {slug === "ui-ux" && (
        <>
          <rect x="3" y="3" width="11" height="11" rx="2" />
          <rect x="18" y="18" width="11" height="11" rx="2" />
          <circle cx="23.5" cy="8.5" r="5.5" />
          <circle cx="8.5" cy="23.5" r="5.5" />
        </>
      )}
      {slug === "motion" &&
        [0, 5, 10].map((x) => (
          <ellipse
            key={x}
            transform={`translate(${x} 0) rotate(24 11 16)`}
            cx="11"
            cy="16"
            rx="7"
            ry="13"
          />
        ))}
      {slug === "writing" && (
        <>
          <path d="M4 28 7 12 20 5l7 7-7 13ZM4 28l10-10M18 3l11 11" />
          <circle cx="16" cy="16" r="2.5" />
        </>
      )}
    </svg>
  );
}

export function OrbitSketch() {
  return (
    <svg
      className="orbit-sketch"
      viewBox="0 0 320 320"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 21 }, (_, i) => (
        <ellipse
          key={i}
          pathLength="1"
          cx="160"
          cy="160"
          rx="69"
          ry="146"
          strokeWidth="1.5"
          transform={`rotate(${i * 6} 160 160)`}
        />
      ))}
    </svg>
  );
}
