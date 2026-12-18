import React from 'react';

interface LikahLogoProps {
  className?: string;
  height?: number;
}

/**
 * Geometric architectural wordmark faithful to LIKAH Design Studio's original mark:
 * clean vertical strokes, detached K chevron, pitched-roof A chevron, modernist split H.
 */
export const LikahLogo: React.FC<LikahLogoProps> = ({
  className = '',
  height = 22,
}) => {
  const width = Math.round(height * 4.55);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 182 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LIKAH Design Studio"
      role="img"
      className={className}
    >
      {/* L */}
      <path d="M2 4H8V31H24V37H2V4Z" fill="currentColor" />
      {/* I */}
      <path d="M36 4H42V37H36V4Z" fill="currentColor" />
      {/* K */}
      <path d="M56 4H62V37H56V4Z" fill="currentColor" />
      <path d="M84 4H76.5L63.5 20.5L77 37H84.8L71.2 20.5L84 4Z" fill="currentColor" />
      {/* A (pitched gable chevron) */}
      <path d="M112 4H106.5L93 37H99.8L109.2 12.8L118.8 37H125.6L112 4Z" fill="currentColor" />
      {/* H (modernist architectural crossbar) */}
      <path d="M140 4H146V37H140V4Z" fill="currentColor" />
      <path d="M167 4H173V37H167V4Z" fill="currentColor" />
      <path d="M150 17.5H167V23.2H150V17.5Z" fill="currentColor" />
    </svg>
  );
};
