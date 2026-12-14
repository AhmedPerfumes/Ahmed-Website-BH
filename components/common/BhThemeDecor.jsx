"use client";

import React, { useId } from "react";

/**
 * Official Flag of the Kingdom of Bahrain mini badge (5 white serrated points on royal crimson).
 */
export const BhFlagMiniIcon = ({
  width = 22,
  height = 15,
  className = "bh-mini-flag flex-shrink-0",
}) => {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`bhFlagClip-${uid}`}>
          <rect width="24" height="16" rx="1.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#bhFlagClip-${uid})`}>
        <rect width="24" height="16" fill="#CE1126" />
        {/* Official 5 white serrated triangles representing the Five Pillars */}
        <path
          d="M0 0 H5.8 L9.6 1.6 L5.8 3.2 L9.6 4.8 L5.8 6.4 L9.6 8.0 L5.8 9.6 L9.6 11.2 L5.8 12.8 L9.6 14.4 L5.8 16 H0 Z"
          fill="#FFFFFF"
        />
      </g>
      <rect
        x="0.25"
        y="0.25"
        width="23.5"
        height="15.5"
        rx="1.25"
        stroke="rgba(166, 123, 48, 0.32)"
        strokeWidth="0.5"
      />
    </svg>
  );
};

/**
 * Waving 3D satin Flag of the Kingdom of Bahrain for the top-right corner of product cards:
 * Starts in pure pearl-white on the left hoist, features 5 crisp white serrated triangles
 * spanning edge-to-edge across natural silk folds, and billows into royal crimson red (#CE1126).
 */
export const BhRibbonTopRight = () => (
  <img
    src="/assets/images/bh-card-flag-tr.png"
    alt=""
    width={384}
    height={336}
    loading="lazy"
    decoding="async"
    aria-hidden="true"
    className="pc__bh-ribbon-tr"
  />
);

/**
 * Waving 3D satin Flag of the Kingdom of Bahrain for the bottom-left corner of product cards:
 * Starts in pure pearl-white flush on the left hoist, features 5 crisp white serrated triangles
 * across 3D satin folds, and billows into royal crimson red (#CE1126) on the right.
 */
export const BhRibbonBottomLeft = () => (
  <img
    src="/assets/images/bh-card-flag-bl.png"
    alt=""
    width={276}
    height={222}
    loading="lazy"
    decoding="async"
    aria-hidden="true"
    className="pc__bh-ribbon-bl"
  />
);

/**
 * Decorative champagne-gold Kingdom of Bahrain / Manama skyline shadow backdrop.
 */
export const BhSkylineBackdrop = () => (
  <div className="pc__bh-skyline" aria-hidden="true">
    <img
      src="/assets/images/bh-skyline-shadow.png"
      alt=""
      loading="lazy"
      decoding="async"
      className="pc__bh-skyline-img"
    />
  </div>
);
