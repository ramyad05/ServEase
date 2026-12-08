import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "../common/ThemeToggle";
import { BellIcon, ChevronsLeftIcon, MenuIcon } from "../common/Icons";
import { customerNav } from "./dashboardNav";
import { customer } from "../../pages/customer/mockCustomer"; // MOCK: replace with real user data later

const iconButton =
  "flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-brand-50 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 md:h-10 md:w-10";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function DashboardTopbar({ collapsed, mobileOpen, onToggleCollapse, onOpenMobile }) {
  const { pathname } = useLocation();
  const current = customerNav.find((item) =>
    item.end ? pathname === item.to : pathname.startsWith(item.to)
  );

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      {/* Phones and tablets: open the drawer */}
      <button
        type="button"
        onClick={onOpenMobile}
        aria-label="Open navigation menu"
        aria-controls="dashboard-sidebar"
        aria-expanded={mobileOpen}
        className={`${iconButton} -ml-2 lg:hidden`}
      >
        <MenuIcon className="h-6 w-6" />
      </button>

      {/* Desktop: collapse / expand the sidebar */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-controls="dashboard-sidebar"
        aria-expanded={!collapsed}
        className={`${iconButton} -ml-2 hidden lg:flex`}
      >
        <ChevronsLeftIcon className={`h-5 w-5 ${collapsed ? "rotate-180" : ""}`} />
      </button>

      <h1 className="min-w-0 truncate text-lg font-semibold text-ink sm:text-xl">
        {current ? current.label : "Dashboard"}
      </h1>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <ThemeToggle />

        <Link to="/customer/notifications" aria-label="Notifications" className={iconButton}>
          <BellIcon />
        </Link>

        <Link
          to="/customer/profile"
          aria-label={`${customer.name}, my profile`}
          className="flex items-center gap-2 rounded-lg p-1 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
            {initials(customer.name)}
          </span>
          <span className="hidden pr-2 text-left md:block">
            <span className="block text-sm font-medium leading-tight text-ink">{customer.name}</span>
            <span className="block text-xs leading-tight text-muted">Customer</span>
          </span>
        </Link>
      </div>
    </header>
  );
}