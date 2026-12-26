import React from 'react';

interface NoobLogoProps {
  variant?: 'dark' | 'light' | 'crimson';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Custom Noob Cafe vector logotype faithfully combining the cafe's real
 * exterior banner wordmark (tilted bold NOOB + barred CAFE) and updated
 * laminated menu crown mark (3-point marigold crown + comic spark strokes).
 */
export const NoobLogo: React.FC<NoobLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm' ? 'h-9' : size === 'lg' ? 'h-16 sm:h-20' : 'h-11';

  const mainFill =
    variant === 'light'
      ? '#FAF4E8'
      : variant === 'crimson'
        ? '#FFFFFF'
        : '#1B1210';

  const subFill =
    variant === 'light'
      ? '#F6C51E'
      : variant === 'crimson'
        ? '#F6C51E'
        : '#C81D2E';

  const crownFill = '#F6C51E';
  const crownStroke = variant === 'dark' ? '#1B1210' : 'none';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 184 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto overflow-visible`}
        role="img"
        aria-label="Noob Cafe"
      >
        {/* 3-Point Marigold Crown perched atop NOOB */}
        <path
          d="M68 18L73 6L84 14L92 4L100 14L111 6L116 18H68Z"
          fill={crownFill}
          stroke={crownStroke}
          strokeWidth={variant === 'dark' ? '1.6' : '0'}
          strokeLinejoin="round"
        />
        {/* Crown base band */}
        <rect
          x="70"
          y="19.5"
          width="44"
          height="3.2"
          rx="1.6"
          fill={crownFill}
          stroke={crownStroke}
          strokeWidth={variant === 'dark' ? '1' : '0'}
        />

        {/* Twin subtle burst rays mirroring signboard logo */}
        <path
          d="M55 13L62 17M52 21L60 22"
          stroke={crownFill}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M129 13L122 17M132 21L124 22"
          stroke={crownFill}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Tilted Italicized NOOB Wordmark */}
        <text
          x="92"
          y="50"
          textAnchor="middle"
          fill={mainFill}
          fontFamily="'Bricolage Grotesque', sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="36"
          letterSpacing="1.5"
        >
          NOOB
        </text>

        {/* Horizontal Flanking Rules + Tracked CAFE Subtext */}
        <line
          x1="28"
          y1="62.5"
          x2="58"
          y2="62.5"
          stroke={subFill}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="92"
          y="67"
          textAnchor="middle"
          fill={subFill}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="700"
          fontSize="13.5"
          letterSpacing="5.5"
        >
          CAFE
        </text>
        <line
          x1="126"
          y1="62.5"
          x2="156"
          y2="62.5"
          stroke={subFill}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
};
