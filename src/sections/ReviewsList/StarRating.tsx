import React from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number; // 0 to 5
  maxRating?: number;
  className?: string;
  starClassName?: string;
  size?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  className = "",
  starClassName = "",
  size = 18,
}) => {
  // Ensure rating is between 0 and maxRating
  const clampedRating = Math.max(0, Math.min(maxRating, rating));

  return (
    <div
      className={`relative inline-block leading-5 ${className}`}
      role="img"
      aria-label={`Rated ${rating} out of ${maxRating} stars`}
      style={{ height: size, width: size * maxRating }}
    >
      {/* Background stars (empty) */}
      <div className="flex items-center absolute left-0 top-0">
        {[...Array(maxRating)].map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={size}
            className={`text-gray-300 fill-transparent ${starClassName}`}
            strokeWidth={1.5}
          />
        ))}
      </div>

      {/* Foreground stars (filled) - clipped by width */}
      <div
        className="absolute flex items-center overflow-hidden left-0 top-0 transition-all duration-300 ease-in-out h-full"
        style={{ width: `${(clampedRating / maxRating) * 100}%` }}
      >
        <div className="flex items-center shrink-0" style={{ width: size * maxRating }}>
          {[...Array(maxRating)].map((_, i) => (
            <Star
              key={`filled-${i}`}
              size={size}
              className={`text-amber-400 fill-amber-400 ${starClassName}`}
              strokeWidth={1.5}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
