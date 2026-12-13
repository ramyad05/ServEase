import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../../components/common/Button";
import { ClockIcon } from "../../components/common/Icons";
import RatingStars from "../../features/services/RatingStars";
import ServiceImage from "../../features/services/ServiceImage";
import ServiceReviews from "../../features/services/ServiceReviews";
import {
  buildServiceDetails,
  formatPrice,
  getServiceById,
} from "../../features/services/serviceDetailsData";

const card = "rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6";

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function BackLink() {
  return (
    <Link
      to="/customer/services"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline focus-visible:outline-2 focus-visible:outline-brand-600"
    >
      <span aria-hidden="true">←</span> Back to Browse Services
    </Link>
  );
}

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const service = useMemo(() => getServiceById(serviceId), [serviceId]);
  const details = useMemo(() => (service ? buildServiceDetails(service) : null), [service]);
  const [bookingNotice, setBookingNotice] = useState(false);

  if (!service) {
    return (
      <div className="space-y-6">
        <BackLink />
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-xl border border-line bg-white px-6 py-12 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-ink">Service not found</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            We couldn't find that service. It may have been removed, or the link may be incorrect.
          </p>
          <Button to="/customer/services" variant="outline" className="mt-6">
            Back to Browse Services
          </Button>
        </div>
      </div>
    );
  }

  const { description, included, provider, hours, reviews } = details;
  const todayIndex = (new Date().getDay() + 6) % 7; // hours list starts on Monday

  return (
    <div className="space-y-6">
      <BackLink />

      {/* Header: image, name, category, provider, rating, location */}
      <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="h-48 sm:h-64">
          <ServiceImage image={service.image} name={service.name} category={service.category} />
        </div>
        <div className="p-5 sm:p-8">
          {service.category && (
            <span className="rounded-full border border-brand-100 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
              {service.category}
            </span>
          )}
          <h2 className="mt-3 break-words text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {service.name}
          </h2>
          <p className="mt-1 text-muted">by {service.provider}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            {service.rating !== null && (
              <span className="flex items-center gap-2">
                <RatingStars rating={service.rating} />
                <span className="font-semibold text-ink">{service.rating.toFixed(1)}</span>
              </span>
            )}
            {service.location && (
              <span className="flex items-center gap-1.5">
                <PinIcon />
                {service.location}
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        {/* Side column: booking + location/hours (shown first on small screens) */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-start-3 lg:row-start-1">
          <section aria-labelledby="booking-heading" className={card}>
            <h3 id="booking-heading" className="text-sm font-medium text-muted">Price</h3>
            <p className="mt-1">
              <span className="text-3xl font-bold text-ink">{formatPrice(service.price)}</span>{" "}
              {service.priceUnit && <span className="text-sm text-muted">{service.priceUnit}</span>}
            </p>
            <Button type="button" className="mt-5 w-full py-3" onClick={() => setBookingNotice(true)}>
              Book Now
            </Button>
            {bookingNotice && (
              <p
                role="status"
                className="mt-3 rounded-lg border border-brand-100 bg-brand-50 px-3 py-2 text-sm text-ink"
              >
                Booking isn't available yet. It will be added in a later phase.
              </p>
            )}
          </section>

          <section aria-labelledby="hours-heading" className={card}>
            <h3 id="hours-heading" className="text-lg font-semibold text-ink">Location &amp; Working Hours</h3>
            {service.location && (
              <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
                <PinIcon />
                {service.location}
              </p>
            )}
            <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-ink">
              <ClockIcon className="h-4 w-4 text-brand-600" />
              Working hours
            </div>
            <ul className="mt-2 divide-y divide-line text-sm">
              {hours.map((row, i) => (
                <li key={row.day} className="flex items-center justify-between gap-3 py-2">
                  <span className={i === todayIndex ? "font-semibold text-ink" : "text-muted"}>
                    {row.day}
                    {i === todayIndex && (
                      <span className="ml-2 rounded-full border border-brand-100 bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600">
                        Today
                      </span>
                    )}
                  </span>
                  <span className={row.hours === "Closed" ? "text-muted" : "text-ink"}>{row.hours}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>

        {/* Main column: description, provider, reviews */}
        <div className="space-y-6 lg:col-span-2 lg:col-start-1 lg:row-start-1">
          <section aria-labelledby="about-heading" className={card}>
            <h3 id="about-heading" className="text-lg font-semibold text-ink">About this service</h3>
            <p className="mt-3 leading-relaxed text-muted">{description}</p>
            <h4 className="mt-5 text-sm font-semibold text-ink">What's included</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {included.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-0.5 text-brand-600">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="provider-heading" className={card}>
            <h3 id="provider-heading" className="text-lg font-semibold text-ink">Service provider</h3>
            <div className="mt-4 flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-600 text-lg font-semibold text-white">
                {provider.initials}
              </span>
              <div className="min-w-0">
                <p className="text-lg font-semibold text-ink">{provider.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{provider.bio}</p>
              </div>
            </div>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted">Experience</dt>
                <dd className="mt-0.5 font-semibold text-ink">{provider.experienceYears} years</dd>
              </div>
              <div>
                <dt className="text-muted">Languages</dt>
                <dd className="mt-0.5 font-semibold text-ink">{provider.languages}</dd>
              </div>
              {provider.serviceArea && (
                <div>
                  <dt className="text-muted">Service area</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{provider.serviceArea}</dd>
                </div>
              )}
            </dl>
          </section>

          <ServiceReviews rating={service.rating} reviews={reviews} />
        </div>
      </div>
    </div>
  );
}