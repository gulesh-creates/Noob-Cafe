import React from 'react';

interface EkCupKhushiSealProps {
  className?: string;
  size?: number;
}

/**
 * Circular vector stamp honoring Noob Cafe's real banner cup ("EK CUP KHUSHI")
 * and storefront tagline ("CHAY. CHAT. CHILL.").
 */
export const EkCupKhushiSeal: React.FC<EkCupKhushiSealProps> = ({
  className = '',
  size = 120,
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="70" cy="70" r="66" fill="#C81D2E" />
        <circle
          cx="70"
          cy="70"
          r="60"
          stroke="#F6C51E"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />

        <defs>
          <path
            id="noobSealPath"
            d="M 70, 70 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>

        <g className="seal-spin" style={{ transformOrigin: '70px 70px' }}>
          <text
            fill="#FAF4E8"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="1.65"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            <textPath href="#noobSealPath" startOffset="0%">
              EK CUP KHUSHI • CHAY • CHAT • CHILL •
            </textPath>
          </text>
        </g>

        {/* Clean geometric steaming chai cup in center */}
        <g stroke="#F6C51E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M53 66H83V76C83 83.2 77.2 89 70 89H66C58.8 89 53 83.2 53 76V66Z" fill="#FAF4E8" fillOpacity="0.14" />
          <path d="M83 69H87.5C90.5 69 93 71.5 93 74.5C93 77.5 90.5 80 87.5 80H82.5" />
          <path d="M51 94H85" />
          <path d="M62 59C62 56 64 54.5 64 51.5" />
          <path d="M70 57C70 54 72 52.5 72 49.5" />
          <path d="M77 59C77 56 79 54.5 79 51.5" />
        </g>
      </svg>
    </div>
  );
};
