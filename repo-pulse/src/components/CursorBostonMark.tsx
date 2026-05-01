import type { SVGProps } from "react";
import { useId } from "react";

/** Cursor Boston mark — teal card with skyline + activity line; community companion identity. */
export function CursorBostonMark(props: SVGProps<SVGSVGElement>) {
  const { className, ...rest } = props;
  const uid = useId().replace(/[:]/g, "");
  const gradId = `cb-grad-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="4" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5eead4" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill={`url(#${gradId})`} opacity="0.95" />
      <path
        d="M8 28 V18 h3v10H8zm5-12 V16 h3v12h-3V16zm5 8 V14 h3v14h-3v-8zm5-5 V12 h3v16h-3V17zm5 6 V15 h3v13h-3v-6zm5-9 V10 h3v18h-3V11z"
        fill="#0f172a"
        opacity="0.22"
      />
      <path
        d="M9 24 L13 19 L17 22 L22 15 L27 20 L31 16"
        stroke="#0f172a"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="31" cy="16" r="2" fill="#0f172a" />
    </svg>
  );
}

export function CursorBostonWordmark(props: SVGProps<SVGSVGElement>) {
  const { className, height = 22, ...rest } = props;
  const h = Number(height);
  const w = (208 / 28) * h;
  return (
    <svg
      viewBox="0 0 208 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      height={h}
      width={w}
      aria-label="Cursor Boston"
      role="img"
      {...rest}
    >
      <text
        x="0"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-display), ui-serif, Georgia, serif"
        fontSize="20"
        fontWeight="600"
        letterSpacing="-0.02em"
      >
        Cursor Boston
      </text>
    </svg>
  );
}
