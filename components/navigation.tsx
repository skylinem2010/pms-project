"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Booking", href: "/booking" },
  { label: "Guests", href: "/guests" },
  { label: "Calendar", href: "/calendar" },
  { label: "Housekeeping", href: "/housekeeping" },
  { label: "Billing", href: "/billing" },
  { label: "Users", href: "/users" },
];

export function Navigation() {
  const { data: session } = useSession();
  const role = session?.user?.role;

  const filteredNav = navigation.filter((item) => {
    if (!role || role === "Admin") return true;
    if (role === "Front Desk") return ["Home", "Booking", "Guests", "Calendar"].includes(item.label);
    if (role === "Housekeeping") return ["Home", "Housekeeping"].includes(item.label);
    if (role === "Accounting") return ["Home", "Billing", "Calendar"].includes(item.label);
    if (role === "Guest") return ["Home", "Booking"].includes(item.label);
    return false;
  });

  return (
    <nav className="hidden items-center gap-4 md:flex">
      {filteredNav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-full px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}