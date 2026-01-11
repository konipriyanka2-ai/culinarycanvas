import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
};

export function StarRating({ rating = 0, totalStars = 5, className }: StarRatingProps) {
  const roundedRating = Math.round(rating);

  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`Rating: ${roundedRating} out of ${totalStars} stars`}>
      {[...Array(totalStars)].map((_, i) => (
        <Star
          key={i}
          className={cn('h-4 w-4', i < roundedRating ? 'fill-current text-yellow-400' : 'text-muted-foreground/30')}
        />
      ))}
    </div>
  );
}
