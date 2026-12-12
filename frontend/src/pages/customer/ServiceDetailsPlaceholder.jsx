import { Link, useParams } from "react-router-dom";
import ComingSoon from "../../components/common/ComingSoon";
import { ClockIcon, StarIcon, UserIcon } from "../../components/common/Icons";
import { getServiceById } from "../../features/services/browseServicesData";

function ReviewStars({ rating }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => <StarIcon key={index} className={`h-4 w-4 ${index < rating ? "fill-current" : ""}`} />)}
    </span>
  );
}

export default function ServiceDetailsPlaceholder() {
  const { serviceId } = useParams();
  const service = getServiceById(serviceId);

  if (!service) {
    return <ComingSoon title="Service details" description="We couldn't find that service. Browse the available services to choose another option." />;
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <Link to="/customer/services" className="inline-flex items-center text-sm font-semibold text-brand-600 hover:underline">← Back to Browse Services</Link>

      <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="h-64 bg-brand-50 sm:h-80 lg:h-full lg:min-h-[410px]"><img src={service.image} alt={service.name} className="h-full w-full object-cover" /></div>
          <div className="flex flex-col p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">{service.category}</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-ink"><StarIcon className="h-4 w-4 fill-current text-amber-500" /> {service.rating} <span className="font-normal text-muted">({service.reviews.length} reviews)</span></span>
            </div>
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{service.name}</h1>
            <p className="mt-2 text-sm text-muted">Provided by <span className="font-semibold text-ink">{service.provider}</span></p>
            <p className="mt-5 text-sm leading-relaxed text-muted">{service.description}</p>
            <div className="mt-6 grid gap-3 border-y border-line py-5 text-sm text-muted sm:grid-cols-2">
              <p><span className="font-semibold text-ink">Location</span><br />{service.location}</p>
              <p><span className="font-semibold text-ink">Working hours</span><br />{service.workingHours}</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
              <p className="text-2xl font-bold text-ink">₹{service.price.toLocaleString("en-IN")} <span className="text-sm font-normal text-muted">/ service</span></p>
              <button type="button" className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">Book Now</button>
            </div>
            <p className="mt-3 text-right text-xs text-muted">Booking will be available soon.</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6" aria-labelledby="provider-heading">
          <h2 id="provider-heading" className="text-lg font-semibold text-ink">About the provider</h2>
          <div className="mt-4 flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600"><UserIcon className="h-5 w-5" /></span>
            <div><p className="font-semibold text-ink">{service.provider}</p><p className="mt-1 text-sm leading-relaxed text-muted">{service.providerBio}</p></div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm text-muted"><ClockIcon className="h-4 w-4 text-brand-600" /> Available during {service.workingHours}</div>
        </section>

        <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6" aria-labelledby="reviews-heading">
          <div className="flex items-center justify-between gap-3"><h2 id="reviews-heading" className="text-lg font-semibold text-ink">Customer reviews</h2><span className="text-sm font-semibold text-ink">{service.rating} / 5</span></div>
          <div className="mt-4 divide-y divide-line">
            {service.reviews.map((review) => <article key={review.name} className="py-4 first:pt-0 last:pb-0"><div className="flex items-center justify-between gap-3"><p className="text-sm font-semibold text-ink">{review.name}</p><ReviewStars rating={review.rating} /></div><p className="mt-2 text-sm leading-relaxed text-muted">{review.text}</p></article>)}
          </div>
        </section>
      </div>
    </div>
  );
}
