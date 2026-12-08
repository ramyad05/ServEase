// Tones use the same utility classes as the rest of the app, so Light/Dark mode both work.
const tones = {
  brand: "bg-brand-50 text-brand-600",
  success: "bg-green-50 text-green-800",
  danger: "bg-slate-100 text-red-600",
};

export default function StatCard({ label, value, icon: Icon, tone = "brand" }) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-white p-4 shadow-sm sm:p-5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${tones[tone]}`}>
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-4 text-2xl font-bold text-ink sm:text-3xl">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}