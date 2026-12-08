import { Link } from "react-router-dom";
import { CalendarIcon } from "../../components/common/Icons";
import BookingStatusBadge from "./BookingStatusBadge";

function formatBookingDate(iso) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default function UpcomingBookings({ bookings }) {
  return (
    <section aria-labelledby="upcoming-heading" className="rounded-xl border border-line bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
        <h2 id="upcoming-heading" className="text-lg font-semibold text-ink">Upcoming Bookings</h2>
        <Link to="/customer/bookings" className="text-sm font-semibold text-brand-600 hover:underline">
          View all
        </Link>
      </div>

      {bookings.length === 0 ? (
        <p className="px-4 py-8 text-center text-sm text-muted sm:px-6">
          You have no upcoming bookings.{" "}
          <Link to="/customer/services" className="font-semibold text-brand-600 hover:underline">
            Browse services
          </Link>
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {bookings.map((b) => (
            <li
              key={b.id}
              className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <CalendarIcon />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{b.service}</p>
                  <p className="text-sm text-muted">{b.provider}</p>
                  <p className="mt-1 text-sm text-muted">
                    <time dateTime={b.startsAt}>{formatBookingDate(b.startsAt)}</time>
                  </p>
                </div>
              </div>
              <BookingStatusBadge status={b.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}