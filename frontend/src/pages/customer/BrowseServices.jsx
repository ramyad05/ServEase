import { useMemo, useState } from "react";
import BrowseServiceCard from "../../components/services/BrowseServiceCard";
import ServiceFilters from "../../components/services/ServiceFilters";
import { browseServices, serviceCategories, serviceLocations } from "../../features/services/browseServicesData";

const initialFilters = { search: "", category: "", location: "", price: "" };

function matchesPrice(price, range) {
  if (range === "under500") return price < 500;
  if (range === "500to1000") return price >= 500 && price <= 1000;
  if (range === "over1000") return price > 1000;
  return true;
}

export default function BrowseServices() {
  const [filters, setFilters] = useState(initialFilters);
  const filteredServices = useMemo(() => browseServices.filter((service) => {
    const query = filters.search.trim().toLowerCase();
    return (!query || `${service.name} ${service.provider} ${service.category}`.toLowerCase().includes(query))
      && (!filters.category || service.category === filters.category)
      && (!filters.location || service.location === filters.location)
      && matchesPrice(service.price, filters.price);
  }), [filters]);

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const clearFilters = () => setFilters(initialFilters);
  const hasActiveFilters = Object.values(filters).some(Boolean);

  return (
    <div className="space-y-6 sm:space-y-8">
      <header>
        <p className="text-sm font-semibold text-brand-600">Find help that fits your day</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">Browse Services</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">Discover trusted local professionals across six service categories. Compare options and find the right fit for your needs.</p>
      </header>
      <ServiceFilters filters={{ ...filters, categories: serviceCategories, locations: serviceLocations }} onChange={updateFilter} onClear={clearFilters} hasActiveFilters={hasActiveFilters} />
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted"><span className="font-semibold text-ink">{filteredServices.length}</span> {filteredServices.length === 1 ? "service" : "services"} found</p>
        {hasActiveFilters && <button type="button" onClick={clearFilters} className="text-sm font-semibold text-brand-600 hover:underline">Reset search</button>}
      </div>
      {filteredServices.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service) => <BrowseServiceCard key={service.id} service={service} />)}
        </div>
      ) : (
        <section className="rounded-xl border border-dashed border-line bg-white px-6 py-14 text-center">
          <h2 className="text-lg font-semibold text-ink">No services match those filters</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">Try a different keyword, broaden your location or clear the filters to see all available services.</p>
          <button type="button" onClick={clearFilters} className="mt-5 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Clear filters</button>
        </section>
      )}
    </div>
  );
}
