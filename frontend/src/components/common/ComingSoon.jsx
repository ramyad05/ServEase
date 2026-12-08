import Button from "./Button";
import { ClockIcon } from "./Icons";

// Simple placeholder for dashboard pages that are not built yet.
export default function ComingSoon({
  title,
  description = "This section is under development and will be available in a later phase.",
  backTo = "/customer",
  backLabel = "Back to Overview",
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-xl border border-line bg-white px-6 py-12 text-center shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <ClockIcon className="h-6 w-6" />
      </span>
      <span className="mt-5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
        Coming Soon
      </span>
      <h2 className="mt-4 text-xl font-semibold text-ink">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      <Button to={backTo} variant="outline" className="mt-6">{backLabel}</Button>
    </div>
  );
}