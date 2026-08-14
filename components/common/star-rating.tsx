'use client';

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: number;
  interactive?: boolean;
}

export function StarRating({ value, onChange, size = 20, interactive = false }: StarRatingProps) {
  const [hover, setHover] = useState(0);
  const display = hover || value;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          whileTap={interactive ? { scale: 0.85 } : undefined}
          className={interactive ? 'cursor-pointer' : 'cursor-default'}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
        >
          <Star
            className={star <= display ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-600'}
            style={{ width: size, height: size }}
          />
        </motion.button>
      ))}
    </div>
  );
}
