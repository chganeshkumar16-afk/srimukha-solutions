import { Star } from "lucide-react";

interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
  size?: number;
}

export function StarRating({
  value,
  onChange,
  readonly = false,
  size = 20,
}: StarRatingProps) {
  return (
    <fieldset className="flex items-center gap-1 border-0 p-0 m-0">
      <legend className="sr-only">Star rating</legend>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          data-ocid={`star_rating.star_${star}`}
          onClick={() => onChange?.(star)}
          className={[
            "transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded",
            readonly ? "cursor-default" : "cursor-pointer hover:scale-110",
          ].join(" ")}
          aria-label={`${star} star${star !== 1 ? "s" : ""}`}
        >
          <Star
            size={size}
            className={
              star <= value
                ? "fill-accent text-accent"
                : "fill-transparent text-muted-foreground"
            }
          />
        </button>
      ))}
    </fieldset>
  );
}
