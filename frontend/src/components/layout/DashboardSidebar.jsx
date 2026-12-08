import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../common/Logo";
import { CloseIcon, LogoutIcon } from "../common/Icons";
import { customerNav } from "./dashboardNav";

/**
 * Responsive sidebar.
 * - Below lg: off-canvas drawer (opened from the top bar, always shows labels).
 * - lg and up: fixed column that can be collapsed to an icon-only rail.
 */
export default function DashboardSidebar({ collapsed, mobileOpen, onCloseMobile }) {
  const navigate = useNavigate();

  const itemBase =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand-600";
  const centered = collapsed ? "lg:justify-center lg:px-0" : "";
  const labelClass = `truncate ${collapsed ? "lg:hidden" : ""}`;

  // Mock logout: no real session exists yet, so it simply goes to the login page.
  const handleLogout = () => {
    onCloseMobile();
    navigate("/login");
  };

  return (
    <aside
      id="dashboard-sidebar"
      aria-label="Dashboard navigation"
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:transition-none ${
        collapsed ? "lg:w-[4.5rem]" : "lg:w-64"
      } ${mobileOpen ? "translate-x-0" : "invisible -translate-x-full lg:visible"}`}
    >
      <div
        className={`flex h-16 shrink-0 items-center justify-between border-b border-line px-4 ${
          collapsed ? "lg:justify-center lg:px-0" : ""
        }`}
      >
        <div className={collapsed ? "lg:w-9 lg:overflow-hidden" : ""}>
          <Logo />
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-brand-50 hover:text-brand-600 lg:hidden"
        >
          <CloseIcon />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Customer">
        {customerNav.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onCloseMobile}
            aria-label={label}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `${itemBase} ${centered} ${
                isActive
                  ? "bg-brand-50 text-brand-600"
                  : "text-muted hover:bg-brand-50 hover:text-brand-600"
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className={labelClass}>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="shrink-0 border-t border-line p-3">
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          title={collapsed ? "Logout" : undefined}
          className={`${itemBase} ${centered} w-full text-muted hover:bg-brand-50 hover:text-brand-600`}
        >
          <LogoutIcon className="h-5 w-5 shrink-0" />
          <span className={labelClass}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
