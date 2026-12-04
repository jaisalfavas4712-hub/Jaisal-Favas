interface MonogramLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function MonogramLogo({className = 'w-10 h-10', variant = 'dark'}: MonogramLogoProps) {
  const strokeColor = variant === 'light' ? '#F2EBDD' : '#173D32';
  const accentColor = '#D6C8A9';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="2"
        stroke={variant === 'light' ? 'rgba(214, 200, 169, 0.45)' : 'rgba(23, 61, 50, 0.25)'}
        strokeWidth="1.25"
      />
      <path
        d="M19 13V28.5C19 32.09 16.31 35 12.75 35C11.15 35 9.85 34.45 9 33.6"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M15.5 13H22.5"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M27 13H37.5M27 13V35M27 23.5H35.5"
        stroke={variant === 'light' ? accentColor : strokeColor}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
    </svg>
  );
}
