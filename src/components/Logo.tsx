import { useId } from 'react';

/** Shield monogram. Same artwork as public/favicon.svg. */
const Logo = ({ className = 'h-8 w-8' }: { className?: string }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3d5afe" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path
        d="M32 4 54 12v18c0 14-9.6 25-22 30C19.6 55 10 44 10 30V12L32 4Z"
        fill="#0b1220"
        stroke={`url(#${id})`}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M19 43 26.5 21 34 43M22.2 35.5h8.6M38.5 21v22H47"
        stroke="#fff"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Logo;
