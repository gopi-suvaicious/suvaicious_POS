import React from 'react';

interface SuvaiciousLogoProps {
  variant?: 'cream' | 'dark';
  size?: number;
}

export const SuvaiciousLogo: React.FC<SuvaiciousLogoProps> = ({
  variant = 'cream',
  size = 40,
}) => {
  const isCream = variant === 'cream';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="16"
        fill={isCream ? '#FFFAF0' : '#34200F'}
        stroke={isCream ? '#E3D2B0' : '#573B23'}
        strokeWidth="2"
      />
      {/* Caramel S body */}
      <path
        d="M42.5 20.5C39.8 17.8 36 16.5 31.8 16.5C24.7 16.5 19.8 20.4 19.8 25.8C19.8 31.6 24.8 34.1 31.1 35.7C36.6 37.1 39.2 38.6 39.2 41.7C39.2 45.2 35.9 47.4 31 47.4C26.7 47.4 23 45.7 20.2 42.7L16.3 47.3C19.8 51 25 53.2 30.8 53.2C39.1 53.2 45 48.7 45 41.5C45 35.2 40.2 32.5 33 30.7C27.9 29.4 25.4 28.2 25.4 25.4C25.4 22.8 27.9 21.1 31.9 21.1C35.1 21.1 37.8 22.1 39.8 24L42.5 20.5Z"
        fill="#AD5F1A"
      />
      {/* Lighter caramel glaze highlight */}
      <path
        d="M40.8 21.2C38.5 19 35.4 17.9 32 17.9C26.3 17.9 22.2 20.9 22.2 25.2C22.2 28.3 24.6 30.1 28.4 31.2"
        stroke="#D98A3D"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M35.5 47.4C38.8 46.5 41.2 44.3 41.2 41.4"
        stroke="#D98A3D"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Subtle glaze sparkle */}
      <path
        d="M46.5 15L47.3 17.7L50 18.5L47.3 19.3L46.5 22L45.7 19.3L43 18.5L45.7 17.7L46.5 15Z"
        fill={isCream ? '#D98A3D' : '#FFFAF0'}
        opacity="0.9"
      />
    </svg>
  );
};
