import RatingStars from "./RatingStars";

export default function ServiceReviews({ rating, reviews }) {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6"
    >
      <h3 id="reviews-heading" className="text-lg font-semibold text-ink">Customer Ratings &amp; Reviews</h3>

      <div className="mt-4 flex items-center gap-4 rounded-lg border border-line bg-slate-50 p-4">
        {rating !== null ? (
          <>
            <p className="text-4xl font-bold text-ink">{rating.toFixed(1)}</p>
            <div>
              <RatingStars rating={rating} className="h-5 w-5" />
              <p className="mt-1 text-sm text-muted">Average rating out of 5</p>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted">This service has no ratings yet.</p>
        )}
      </div>

      <ul className="mt-2 divide-y divide-line">
        {reviews.map((r) => (
          <li key={r.id} className="flex gap-3 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-600">
              {r.initials}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-semibold text-ink">{r.reviewer}</p>
                <RatingStars rating={r.rating} />
                <p className="text-xs text-muted">{r.when}</p>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{r.comment}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted">Sample reviews shown for demonstration.</p>
    </section>
  );
}