import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (p: P): P => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...p,
});

export const Copy = (p: P) => (
  <svg {...base(p)}>
    <rect x="8.5" y="8.5" width="11" height="12" rx="2.6" />
    <path d="M15.5 8.5V6.1A2.6 2.6 0 0 0 12.9 3.5H7.1A2.6 2.6 0 0 0 4.5 6.1v7.8a2.6 2.6 0 0 0 2.6 2.6h1.4" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.4 4.3L19 7.2" />
  </svg>
);

export const Mic = (p: P) => (
  <svg {...base(p)}>
    <rect x="9" y="3" width="6" height="11.5" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
  </svg>
);

export const Bicycle = (p: P) => (
  <svg {...base(p)}>
    <circle cx="5.5" cy="16" r="3.5" />
    <circle cx="18.5" cy="16" r="3.5" />
    <path d="M5.5 16 9 9h6.5l3 7M9 9l3.2 7h-6.7M15.5 9 14.6 6.5H17" />
  </svg>
);

export const House = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-5.5h-5v5.5h-4A1.5 1.5 0 0 1 4 19z" />
  </svg>
);

export const Bulb = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5Z" />
  </svg>
);

export const Tray = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 13.5 6 5.5h12l2.5 8V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z" />
    <path d="M3.5 13.5H8l1.3 2.2h5.4l1.3-2.2h4.5" />
  </svg>
);

export const Cloud = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 18.5h10.2a4.3 4.3 0 0 0 .5-8.6 6 6 0 0 0-11.5 1.6A3.6 3.6 0 0 0 7 18.5Z" />
  </svg>
);

export const Plane = (p: P) => (
  <svg {...base(p)}>
    <path d="M10.2 20.5 12 15l-6.5 1.5L4.5 15 11 11.5V5a1.5 1.5 0 0 1 3 0v6.5l6.5 3.5-1 1.5L13 15l1.8 5.5" />
  </svg>
);

export const Lock = (p: P) => (
  <svg {...base(p)}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </svg>
);

export const Doc = (p: P) => (
  <svg {...base(p)}>
    <path d="M6.5 3.5h7l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5Z" />
    <path d="M13.5 3.5V8H18M8.5 12.5h7M8.5 16h5" />
  </svg>
);

export const Share = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5v11M8 7.2l4-3.7 4 3.7M7.5 10.5H6.4A1.9 1.9 0 0 0 4.5 12.4v6.2a1.9 1.9 0 0 0 1.9 1.9h11.2a1.9 1.9 0 0 0 1.9-1.9v-6.2a1.9 1.9 0 0 0-1.9-1.9h-1.1" />
  </svg>
);

export const Island = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="8" width="18" height="8" rx="4" />
    <circle cx="7.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const Toggle = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
  </svg>
);

export const Wand = (p: P) => (
  <svg {...base(p)}>
    <path d="m4 20 11-11M14 4.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7zM19 10l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" />
  </svg>
);

export const Search = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m15 15 5 5" />
  </svg>
);

export const Gauge = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 16.5a8 8 0 1 1 15 0" />
    <path d="m12 13 3.5-4" />
    <circle cx="12" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const Pencil = (p: P) => (
  <svg {...base(p)}>
    <path d="M14.5 5.5 18.5 9.5M4.5 19.5l1-4.5L15.8 4.7a1.7 1.7 0 0 1 2.4 0l1.1 1.1a1.7 1.7 0 0 1 0 2.4L9 18.5z" />
  </svg>
);

export const Pin = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 4.5h6M10 4.5v5.2L7 13h10l-3-3.3V4.5M12 13v7" />
  </svg>
);

export const Waveform = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3" />
  </svg>
);

export const Arrow = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Apple = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-2.7-4ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3Z" />
  </svg>
);
