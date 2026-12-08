import { SearchIcon, XCircleIcon } from "../common/Icons";

export default function ServiceFilters({ filters, onChange, onClear, hasActiveFilters }) {
  return (
    <section aria-labelledby="service-filters-heading" className="rounded-xl border border-line bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="service-filters-heading" className="text-base font-semibold text-ink">Refine your search</h2>
        {hasActiveFilters && (
          <button type="button" onClick={onClear} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
            <XCircleIcon className="h-4 w-4" />
            Clear filters
          </button>
        )}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative sm:col-span-2 lg:col-span-1">
          <span className="sr-only">Search services</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
            placeholder="Search services"
            className="h-11 w-full rounded-lg border border-line bg-white pl-9 pr-3 text-sm text-ink outline-none placeholder:text-muted focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <label>
          <span className="sr-only">Category</span>
          <select value={filters.category} onChange={(event) => onChange("category", event.target.value)} className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100">
            <option value="">All categories</option>
            {filters.categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Location</span>
          <select value={filters.location} onChange={(event) => onChange("location", event.target.value)} className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100">
            <option value="">All locations</option>
            {filters.locations.map((location) => <option key={location} value={location}>{location}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Price range</span>
          <select value={filters.price} onChange={(event) => onChange("price", event.target.value)} className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100">
            <option value="">Any price</option>
            <option value="under500">Under ₹500</option>
            <option value="500to1000">₹500 – ₹1,000</option>
            <option value="over1000">Over ₹1,000</option>
          </select>
        </label>
      </div>
    </section>
  );
}
