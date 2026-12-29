const paths = {
  copy: "M8 8h13v13H8z M4 16H3V3h13v1",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  cross: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 8l8 8M16 8l-8 8",
  pix: "M3 10 10 3q2-2 4 0l7 7q2 2 0 4l-7 7q-2 2-4 0l-7-7q-2-2 0-4z M5 8h3l4 4 4-4h3M5 16h3l4-4 4 4h3",
  terminal: "M3 5h18v14H3z M7 9l3 3-3 3m5 0h5",
  bolt: "M14 2 5 14h6l-1 8 9-12h-6z",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  chevron: "m5 9 7 7 7-7",
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 12l3 3 5-6",
  minus: "M5 12h14",
  shield: "M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M8 12l3 3 5-6",
  cube: "M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5M12 12v10",
};

export function Icon({
  name,
  className = "",
}: {
  name: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
