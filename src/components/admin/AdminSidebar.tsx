"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ mobileOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { name: "Overview", href: "/admin/dashboard", icon: "dashboard" },
    { name: "User Management", href: "/admin/users", icon: "group" },
    { name: "Department Management", href: "/admin/departments-management", icon: "corporate_fare" },
    { name: "Agent Management", href: "/admin/departments", icon: "support_agent" },
    { name: "Permissions", href: "/admin/permissions", icon: "admin_panel_settings" },
    { name: "Categories", href: "/admin/categories", icon: "category" },
    { name: "Ticket Management", href: "/admin/ticket-management", icon: "confirmation_number" },
    { name: "Reports", href: "/admin/reports", icon: "assessment" },
    { name: "Audit Logs", href: "/admin/audit-logs", icon: "analytics" },
    { name: "Knowledge Base", href: "/admin/knowledge-base", icon: "lightbulb" },
    { name: "Manage Resources", href: "/admin/resources", icon: "folder_managed" },
    { name: "Pricing Plans", href: "/admin/pricing-plans", icon: "payments" },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-full w-[280px] bg-surface-container-lowest border-r border-outline-variant shadow-sm flex flex-col p-stack-md z-40 transition-transform duration-200 ease-out ${
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      {/* Brand Header */}
      <div className="mb-stack-lg px-2 flex items-start justify-between gap-2">
        <div>
          <Link
            href="/customer/knowledge-base"
            onClick={onClose}
            className="font-headline-md text-headline-md font-bold text-primary"
          >
            TMS Enterprise
          </Link>
          <p className="text-label-md font-label-md text-secondary opacity-70">
            Admin Suite
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-secondary hover:bg-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin/dashboard" && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-secondary-container text-on-secondary-container font-semibold shadow-xs"
                  : "text-secondary hover:bg-surface-container-high active:scale-98"
              }`}
            >
              <span className={`material-symbols-outlined ${isActive ? "text-primary font-bold" : ""}`}>
                {item.icon}
              </span>
              <span className="font-body-md text-body-md">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Cross-Portal Switcher */}
      <div className="pt-3 mt-3 border-t border-outline-variant">
        <Link
          href="/agent/dashboard"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-secondary hover:bg-surface-container-high transition-colors"
        >
          <span className="material-symbols-outlined">support_agent</span>
          <span className="font-body-md text-body-md">Switch to Agent View</span>
        </Link>
      </div>
    </aside>
  );
}
