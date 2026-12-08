import { Link } from "react-router-dom";
import StatCard from "../../components/common/StatCard";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClipboardIcon,
  ClockIcon,
  SearchIcon,
  XCircleIcon,
} from "../../components/common/Icons";
import ServiceCard from "../../features/services/ServiceCard";
import { categories } from "../../features/services/categories";
import UpcomingBookings from "../../features/bookings/UpcomingBookings";
import { bookings, getBookingStats, getUpcomingBookings } from "../../features/bookings/mockBookings";
import { customer, recommendedCategoryNames } from "./mockCustomer";

const quickActions = [
  {
    to: "/customer/services",
    title: "Browse Services",
    text: "Find trusted professionals for your everyday needs.",
    icon: SearchIcon,
  },
  {
    to: "/customer/bookings",
    title: "View My Bookings",
    text: "Check your upcoming and past bookings.",
    icon: CalendarIcon,
  },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function CustomerOverview() {
  const firstName = customer.name.split(" ")[0];
  const stats = getBookingStats(bookings);
  const upcoming = getUpcomingBookings(bookings).slice(0, 3);
  const recommended = categories.filter((c) => recommendedCategoryNames.includes(c.name));

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome */}
      <section className="rounded-2xl border border-line bg-gradient-to-br from-brand-50 to-white p-5 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {getGreeting()}, {firstName}!
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Welcome to your ServEase dashboard. Discover trusted local professionals, keep track of
          your bookings and manage your account in one place.
        </p>
      </section>

      {/* Statistics */}
      <section aria-label="Booking statistics" className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        <StatCard label="Total Bookings" value={stats.total} icon={ClipboardIcon} />
        <StatCard label="Upcoming Bookings" value={stats.upcoming} icon={ClockIcon} />
        <StatCard label="Completed Bookings" value={stats.completed} icon={CheckCircleIcon} tone="success" />
        <StatCard label="Cancelled Bookings" value={stats.cancelled} icon={XCircleIcon} tone="danger" />
      </section>

      {/* Quick actions */}
      <section aria-labelledby="quick-actions-heading">
        <h2 id="quick-actions-heading" className="text-lg font-semibold text-ink">Quick Actions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {quickActions.map(({ to, title, text, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{title}</span>
                <span className="block text-sm text-muted">{text}</span>
              </span>
              <ArrowRightIcon className="h-5 w-5 shrink-0 text-muted" />
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming bookings */}
      <UpcomingBookings bookings={upcoming} />

      {/* Recommended services (reuses the homepage ServiceCard) */}
      <section aria-labelledby="recommended-heading">
        <div className="flex items-center justify-between gap-3">
          <h2 id="recommended-heading" className="text-lg font-semibold text-ink">Recommended Services</h2>
          <Link to="/customer/services" className="text-sm font-semibold text-brand-600 hover:underline">
            Browse all
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {recommended.map((c) => (
            <Link
              key={c.name}
              to="/customer/services"
              className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <ServiceCard {...c} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}