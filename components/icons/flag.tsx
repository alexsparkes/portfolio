import type { CSSProperties } from "react";

/** Lightweight inline SVG flags for the three regions featured in the gallery. */
export const Flag = ({
  code,
  style,
}: {
  code: string;
  alt?: string;
  style?: CSSProperties;
}) => {
  const key = code.toLowerCase();

  if (key === "es") {
    return (
      <svg
        viewBox="0 0 21 14"
        aria-hidden="true"
        style={style}
      >
        <rect width="21" height="14" fill="#AA151B" />
        <rect y="3.5" width="21" height="7" fill="#F1BF00" />
      </svg>
    );
  }

  if (key === "gb_wls") {
    return (
      <svg
        viewBox="0 0 21 14"
        aria-hidden="true"
        style={style}
      >
        <rect width="21" height="7" fill="#FFFFFF" />
        <rect y="7" width="21" height="7" fill="#00AB39" />
        <path
          d="M6.2 9.8c1-.9 2-1.1 3.1-.8l-.6 1.4 1.4-.4.6-1.2c.9.1 1.8-.3 2.5-.9l1.2 1.1.8-.8-1-1.3c.6-.7.9-1.4.8-2.2-.8.5-1.5.5-2.1.1.4-.8.2-1.6-.4-2.1-.4.7-1.1 1-1.9.9-.8-.2-1.6.1-2.2.7l-1.3-.3.6 1c-.9.3-1.4.9-1.5 1.8.8-.3 1.4-.2 2 .2-.9.5-1.6 1.3-2 2.8z"
          fill="#D30731"
        />
      </svg>
    );
  }

  // Default: GB (Union Jack)
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      style={style}
    >
      <clipPath id="gb-clip">
        <rect width="60" height="40" />
      </clipPath>
      <g clipPath="url(#gb-clip)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="13" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="8" />
      </g>
    </svg>
  );
};
