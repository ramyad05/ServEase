import { Link, useParams } from "react-router-dom";
import ComingSoon from "../../components/common/ComingSoon";
import { getServiceById } from "../../features/services/browseServicesData";

export default function ServiceDetailsPlaceholder() {
  const { serviceId } = useParams();
  const service = getServiceById(serviceId);

  if (!service) {
    return <ComingSoon title="Service details" description="We couldn't find that service. Browse the available services to choose another option." />;
  }

  return (
    <div className="space-y-6">
      <Link to="/customer/services" className="text-sm font-semibold text-brand-600 hover:underline">← Back to Browse Services</Link>
      <section className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">{service.category}</span>
        <h1 className="mt-4 text-2xl font-bold text-ink">{service.name}</h1>
        <p className="mt-2 text-muted">Provided by {service.provider} · {service.location}</p>
        <p className="mt-6 text-sm leading-relaxed text-muted">Service details and booking options will be available in a later phase. This placeholder confirms that the selected service can be opened from the Browse Services page.</p>
        <p className="mt-5 text-lg font-bold text-ink">₹{service.price.toLocaleString("en-IN")} <span className="text-sm font-normal text-muted">/ service · ★ {service.rating}</span></p>
      </section>
    </div>
  );
}
