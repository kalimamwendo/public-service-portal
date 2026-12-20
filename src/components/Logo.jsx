import React from 'react';

/**
 * Temporary brand emblem placeholder for the Malawi Public Service Complaint Portal.
 * Deliberately does not use the official Malawi Coat of Arms.
 * Replace this component with an authorised image asset once provided.
 */
export default function Logo({ variant = 'dark', size = 44 }) {
  const isLight = variant === 'light';
  const shieldFill = isLight ? '#FFFFFF' : '#087A3D';
  const shieldStroke = isLight ? '#A9E8C6' : '#064E32';
  const innerStroke = isLight ? '#064E32' : '#FFFFFF';
  const sunFill = isLight ? '#087A3D' : '#F4C430';
  const pillarFill = isLight ? '#064E32' : '#FFFFFF';
  const accentLine = isLight ? '#087A3D' : '#A9E8C6';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Malawi Public Service Complaint Portal Emblem Placeholder"
      className="brand-emblem"
    >
      {/* Shield outline */}
      <path
        d="M24 3L6 9.5V22.5C6 33.4 13.7 42.3 24 45C34.3 42.3 42 33.4 42 22.5V9.5L24 3Z"
        fill={shieldFill}
        stroke={shieldStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Inner shield border */}
      <path
        d="M24 6.5L9.5 11.7V22.2C9.5 31.1 15.7 38.4 24 40.9C32.3 38.4 38.5 31.1 38.5 22.2V11.7L24 6.5Z"
        stroke={innerStroke}
        strokeWidth="1.2"
        strokeOpacity="0.35"
        strokeLinejoin="round"
      />
      {/* Stylized rising sun rays */}
      <g stroke={sunFill} strokeWidth="1.6" strokeLinecap="round">
        <line x1="24" y1="11.5" x2="24" y2="14.5" />
        <line x1="17" y1="14" x2="19" y2="16.2" />
        <line x1="31" y1="14" x2="29" y2="16.2" />
        <line x1="13.8" y1="19.5" x2="16.6" y2="19.5" />
        <line x1="34.2" y1="19.5" x2="31.4" y2="19.5" />
      </g>
      {/* Half sun */}
      <path
        d="M18.2 21.5C18.2 18.3 20.8 15.7 24 15.7C27.2 15.7 29.8 18.3 29.8 21.5H18.2Z"
        fill={sunFill}
      />
      {/* Civic pillars representing public institutions */}
      <rect x="14.5" y="23.5" width="19" height="2" rx="1" fill={pillarFill} />
      <rect x="16.5" y="26.5" width="2.4" height="7" rx="0.6" fill={pillarFill} />
      <rect x="20.8" y="26.5" width="2.4" height="7" rx="0.6" fill={pillarFill} />
      <rect x="25.1" y="26.5" width="2.4" height="7" rx="0.6" fill={pillarFill} />
      <rect x="29.4" y="26.5" width="2.4" height="7" rx="0.6" fill={pillarFill} />
      {/* Base line */}
      <rect x="14" y="34.5" width="20" height="2.2" rx="1" fill={accentLine} />
    </svg>
  );
}
