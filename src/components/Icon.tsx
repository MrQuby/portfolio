import type { IconName } from '../data/profile';

type Name = IconName | 'github' | 'linkedin' | 'facebook' | 'mail' | 'pin' | 'download' | 'arrow' | 'external' | 'award' | 'cap' | 'badge';

const strokePaths: Partial<Record<Name, string>> = {
  shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4',
  alert: 'M12 9v4m0 4h.01M10.3 3.9L2.4 17.5A2 2 0 004.1 20.5h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  server: 'M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01',
  network: 'M12 4v5m0 0H6v4m6-4h6v4M4 13h4v4H4zM10 13h4v4h-4zM16 13h4v4h-4z',
  chip: 'M8 8h8v8H8zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3M5 5h14v14H5z',
  wrench: 'M14.7 6.3a4 4 0 00-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 005.2-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z',
  code: 'M8 7l-5 5 5 5m8-10l5 5-5 5',
  mail: 'M3 6h18v12H3zm0 0l9 7 9-7',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  download: 'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
  external: 'M14 4h6v6m0-6L10 14M19 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1h5',
  award: 'M12 15a6 6 0 100-12 6 6 0 000 12zm-3.5 4.5L7 22l5-2 5 2-1.5-7.5',
  cap: 'M2 9l10-5 10 5-10 5L2 9zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',
  badge: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
};

const fillPaths: Partial<Record<Name, string>> = {
  github:
    'M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z',
  linkedin:
    'M4.98 3.5a2.49 2.49 0 11-4.98 0 2.49 2.49 0 014.98 0zM.22 8h4.76v16H.22zM8.34 8h4.56v2.19h.07c.63-1.2 2.18-2.47 4.5-2.47 4.81 0 5.7 3.17 5.7 7.29V24h-4.75v-7.98c0-1.9-.03-4.35-2.65-4.35-2.66 0-3.06 2.07-3.06 4.21V24H8.34z',
  facebook:
    'M9 8H6v4h3v12h5V12h3.64L18 8h-4V6.33C14 5.38 14.19 5 15.12 5H18V0h-3.81C10.6 0 9 1.58 9 4.62z',
};

const Icon = ({ name, className = 'h-5 w-5' }: { name: Name; className?: string }) => {
  const fill = fillPaths[name];
  if (fill) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d={fill} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={strokePaths[name]} />
    </svg>
  );
};

export default Icon;
