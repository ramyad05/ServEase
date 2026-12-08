import { Link } from "react-router-dom";
import { ArrowRightIcon, StarIcon } from "../common/Icons";

export default function BrowseServiceCard({ service }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">{service.category}</span>
        <span className="flex items-center gap-1 text-sm font-semibold text-ink"><StarIcon className="h-4 w-4 fill-current text-amber-500" />{service.rating}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">{service.name}</h3>
      <p className="mt-1 text-sm text-muted">by {service.provider}</p>
      <div className="mt-4 flex flex-1 flex-col justify-end gap-2 text-sm text-muted">
        <p className="flex items-center gap-2"><span aria-hidden="true">⌖</span>{service.location}</p>
        <p className="text-base font-bold text-ink">₹{service.price.toLocaleString("en-IN")} <span className="text-xs font-normal text-muted">/ service</span></p>
      </div>
      <Link to={`/customer/services/${service.id}`} className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-brand-600 px-4 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
        View Details <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </article>
  );
}
