import {
  OverviewIcon,
  SearchIcon,
  CalendarIcon,
  StarIcon,
  BellIcon,
  UserIcon,
} from "../common/Icons";

// Customer dashboard navigation. `end: true` means the link is active only on its exact path.
export const customerNav = [
  { label: "Overview", to: "/customer", icon: OverviewIcon, end: true },
  { label: "Browse Services", to: "/customer/services", icon: SearchIcon },
  { label: "My Bookings", to: "/customer/bookings", icon: CalendarIcon },
  { label: "Reviews", to: "/customer/reviews", icon: StarIcon },
  { label: "Notifications", to: "/customer/notifications", icon: BellIcon },
  { label: "My Profile", to: "/customer/profile", icon: UserIcon },
];