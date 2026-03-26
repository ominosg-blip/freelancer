"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function DashboardNav() {
  const pathname = usePathname();

  const links = [
    { name: "Overview", href: "/dashboard" },
    { name: "Orders", href: "/dashboard/orders" },
    { name: "Inbox", href: "/dashboard/inbox" },
    { name: "Earnings", href: "/dashboard/earnings" },
    { name: "Profile", href: "/dashboard/profile" },
  ];

  return (
    <div className="bg-white/95 backdrop-blur-xl border-b border-stone-200 sticky top-16 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <nav className="flex space-x-8 w-full overflow-x-auto">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  isActive
                    ? "border-teal-600 text-teal-600"
                    : "border-transparent text-stone-500 hover:text-stone-900 hover:border-stone-300"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}