import { Star } from "lucide-react";

export interface RatingProps {
  value: number;
  max?: number;
  reviewCount?: number;
  size?: number;
}

export default function Rating({ value, max = 5, reviewCount, size = 16 }: RatingProps) {
  const fillFractions = Array.from({ length: max }, (_, i) =>
    Math.min(Math.max(value - i, 0), 1)
  );

  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${value} out of ${max}`}>
      <div className="flex items-center gap-0.5">
        {fillFractions.map((fill, index) => (
          <span
            key={index}
            className="relative inline-block shrink-0"
            style={{ width: size, height: size }}
          >
            <Star size={size} className="absolute inset-0 text-[var(--text-disable)]" />
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star size={size} className="text-[var(--color-primary)]" fill="currentColor" />
              </span>
            )}
          </span>
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="ml-1 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
