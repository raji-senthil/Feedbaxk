'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  value: number;
  onChange: (value: number) => void;
  starCount?: number;
};

export default function StarRating({ value, onChange, starCount = 5 }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState(0);
  const stars = Array(starCount).fill(0);

  const handleClick = (clickedValue: number) => {
    onChange(clickedValue);
  };

  const handleMouseOver = (hoveredValue: number) => {
    setHoverValue(hoveredValue);
  };

  const handleMouseLeave = () => {
    setHoverValue(0);
  };

  return (
    <div className="flex items-center space-x-1" onMouseLeave={handleMouseLeave}>
      {stars.map((_, index) => {
        const starValue = index + 1;
        return (
          <button
            type="button"
            key={index}
            onClick={() => handleClick(starValue)}
            onMouseOver={() => handleMouseOver(starValue)}
            className="p-0 m-0 bg-transparent border-none"
            aria-label={`Rate ${starValue} star${starValue > 1 ? 's' : ''}`}
          >
            <Star
              className={cn(
                'h-8 w-8 cursor-pointer transition-colors duration-200',
                (hoverValue || value) >= starValue
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-muted-foreground/50'
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
