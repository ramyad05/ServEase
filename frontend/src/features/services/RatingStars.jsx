import { StarIcon } from "../../components/common/Icons";

// Five stars filled to the rounded rating. Screen readers get the text label instead of the icons.
export default function RatingStars({ rating, className = "h-4 w-4" }) {
  const filled = Math.round(rating);
  return (
    <span role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon
          key={n}
          className={`${className} ${n <= filled ? "fill-accent-500 text-accent-500" : "text-slate-300"}`}
        />
      ))}
    </span>
  );
}