/**
 * Crisp inline vector illustrations for the 5-step "How It Works" flow,
 * styled in navy, civic blue, and primary green to match the reference design.
 */

export function SubmitReportIllustration() {
  return (
    <svg
      width="86"
      height="68"
      viewBox="0 0 86 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="11"
        y="9"
        width="64"
        height="42"
        rx="4"
        fill="#FFFFFF"
        stroke="#1E3A5F"
        strokeWidth="2.6"
      />
      <rect x="15" y="13" width="56" height="34" rx="1.5" fill="#F0F5FA" />
      <rect x="20" y="18" width="28" height="3.2" rx="1.6" fill="#94A3B8" />
      <rect x="20" y="25" width="46" height="2.6" rx="1.3" fill="#CBD5E1" />
      <rect x="20" y="31" width="38" height="2.6" rx="1.3" fill="#CBD5E1" />
      <rect x="44" y="36" width="22" height="8" rx="3" fill="#087A3D" />
      <path
        d="M50 40H59M56.5 37.5L59.5 40L56.5 42.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 54.5H82L78 59.5H8L4 54.5Z"
        fill="#1E3A5F"
      />
      <rect x="35" y="54.5" width="16" height="2" rx="1" fill="#64748B" />
    </svg>
  );
}

export function AnalyseIllustration() {
  return (
    <svg
      width="86"
      height="68"
      viewBox="0 0 86 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left neural circuit half */}
      <path
        d="M36 14C28 14 23 19 23 25C18 26 15 30 16 35C14 39 16 44 20 46C20 51 25 56 32 56H37V14H36Z"
        fill="#EFF6FF"
        stroke="#1D4ED8"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Right neural circuit half */}
      <path
        d="M50 14C58 14 63 19 63 25C68 26 71 30 70 35C72 39 70 44 66 46C66 51 61 56 54 56H49V14H50Z"
        fill="#EFF6FF"
        stroke="#1D4ED8"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Outer circuit pins */}
      <g stroke="#1D4ED8" strokeWidth="2.1" strokeLinecap="round">
        <line x1="23" y1="22" x2="15" y2="20" />
        <line x1="16" y1="34" x2="9" y2="34" />
        <line x1="20" y1="47" x2="13" y2="51" />
        <line x1="63" y1="22" x2="71" y2="20" />
        <line x1="70" y1="34" x2="77" y2="34" />
        <line x1="66" y1="47" x2="73" y2="51" />
      </g>
      <circle cx="13" cy="19.5" r="2.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
      <circle cx="7.5" cy="34" r="2.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
      <circle cx="11.5" cy="52" r="2.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
      <circle cx="73" cy="19.5" r="2.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
      <circle cx="78.5" cy="34" r="2.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
      <circle cx="74.5" cy="52" r="2.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
      {/* Central AI chip */}
      <rect
        x="30"
        y="22"
        width="26"
        height="24"
        rx="4"
        fill="#FFFFFF"
        stroke="#087A3D"
        strokeWidth="2.4"
      />
      <text
        x="43"
        y="38.5"
        textAnchor="middle"
        fill="#1D4ED8"
        fontSize="13.5"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        AI
      </text>
    </svg>
  );
}

export function FindPlaceIllustration() {
  return (
    <svg
      width="86"
      height="68"
      viewBox="0 0 86 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Pediment roof */}
      <path
        d="M12 24L43 7L74 24H12Z"
        fill="#1E3A5F"
      />
      <path d="M22 21L43 10.5L64 21H22Z" fill="#2A4D7C" />
      {/* Cornice */}
      <rect x="14" y="24" width="58" height="4.2" rx="1" fill="#087A3D" />
      {/* Columns */}
      <rect x="19" y="30" width="7" height="21" rx="1" fill="#1E3A5F" />
      <rect x="32.5" y="30" width="7" height="21" rx="1" fill="#1E3A5F" />
      <rect x="46.5" y="30" width="7" height="21" rx="1" fill="#1E3A5F" />
      <rect x="60" y="30" width="7" height="21" rx="1" fill="#1E3A5F" />
      {/* Base steps */}
      <rect x="13" y="51" width="60" height="4" rx="1" fill="#1E3A5F" />
      <rect x="9" y="56" width="68" height="4.5" rx="1.2" fill="#0F2642" />
    </svg>
  );
}

export function GuidanceIllustration() {
  return (
    <svg
      width="86"
      height="68"
      viewBox="0 0 86 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Envelope body */}
      <rect
        x="11"
        y="16"
        width="54"
        height="36"
        rx="4"
        fill="#EFF6FF"
        stroke="#1D4ED8"
        strokeWidth="2.6"
      />
      {/* Envelope flap lines */}
      <path
        d="M12.5 18L38 37L63.5 18"
        stroke="#1D4ED8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 50L29 35M63 50L47 35"
        stroke="#93C5FD"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Green verification badge */}
      <circle
        cx="61"
        cy="47"
        r="12.5"
        fill="#087A3D"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      <path
        d="M55.5 47.2L59.2 51L66.5 43.2"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrackReportIllustration() {
  return (
    <svg
      width="86"
      height="68"
      viewBox="0 0 86 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Clipboard body */}
      <rect
        x="21"
        y="12"
        width="44"
        height="50"
        rx="5"
        fill="#FFFFFF"
        stroke="#1D4ED8"
        strokeWidth="2.6"
      />
      {/* Clipboard clip */}
      <rect
        x="33"
        y="6.5"
        width="20"
        height="10"
        rx="3"
        fill="#087A3D"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <circle cx="43" cy="11.5" r="2" fill="#FFFFFF" />
      {/* Checklist row 1 */}
      <path
        d="M28.5 27.5L31.5 30.5L36.5 24.5"
        stroke="#087A3D"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="41" y="26.5" width="17" height="3.2" rx="1.6" fill="#94A3B8" />
      {/* Checklist row 2 */}
      <path
        d="M28.5 39L31.5 42L36.5 36"
        stroke="#087A3D"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="41" y="38" width="15" height="3.2" rx="1.6" fill="#94A3B8" />
      {/* Checklist row 3 */}
      <path
        d="M28.5 50.5L31.5 53.5L36.5 47.5"
        stroke="#087A3D"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="41" y="49.5" width="12" height="3.2" rx="1.6" fill="#CBD5E1" />
    </svg>
  );
}
