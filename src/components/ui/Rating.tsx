"use client";

import React from "react";

type RatingProps = {
  initialValue?: number;
  rating?: number;
  size?: number;
  readonly?: boolean;
  allowFraction?: boolean;
  SVGclassName?: string;
  emptyClassName?: string;
};

const Rating = ({
  initialValue = 0,
  rating = 0,
  size = 15,
  SVGclassName = "inline-block",
}: RatingProps) => {
  const value = initialValue || rating;
  
  return (
    <div className="flex items-center space-x-0.5 select-none" style={{ display: "inline-flex" }}>
      {[0, 1, 2, 3, 4].map((index) => {
        const starValue = index + 1;
        let fillPercent = 0;
        
        if (value >= starValue) {
          fillPercent = 100;
        } else if (value > index && value < starValue) {
          fillPercent = (value - index) * 100;
        }

        // Generate a stable and safe unique ID for the gradient fill
        const gradientId = `star-grad-${index}-${Math.round(value * 10)}`;

        return (
          <svg
            key={index}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={SVGclassName}
            style={{ display: "inline-block", verticalAlign: "middle" }}
          >
            <defs>
              <linearGradient id={gradientId}>
                <stop offset={`${fillPercent}%`} stopColor="#FFC107" />
                <stop offset={`${fillPercent}%`} stopColor="#E5E7EB" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill={`url(#${gradientId})`}
            />
          </svg>
        );
      })}
    </div>
  );
};

export default Rating;
