"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { logout, selectRoleName } from "@/src/store/slices/authSlice";
import {
  Ticket,
  LayoutDashboard,
  List,
  BarChart,
  Settings,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";

interface AgentSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function AgentSidebar({ mobileOpen = false, onClose }: AgentSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userRole = useAppSelector(selectRoleName);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(logout());
    router.push("/login");
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen w-[280px] flex-col border-r border-outline-variant bg-surface-container-lowest p-stack-md transition-transform duration-200 ease-out ${
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      <div className="mb-10 flex items-center justify-between gap-2 px-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-container text-on-primary">
            <Ticket aria-hidden className="size-6" fill="currentColor" />
          </div>
          <div>
            <h1 className="text-headline-md font-bold leading-tight text-primary-container">
              TMS Enterprise
            </h1>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Agent Portal
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
          >
            <X className="size-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto">
        <Link
          href="/agent/dashboard"
          onClick={onClose}
          className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 font-label-md text-label-md transition-all ${
            pathname === "/agent/dashboard"
              ? "bg-secondary-container font-bold text-on-secondary-container"
              : "text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          {pathname === "/agent/dashboard" && (
            <div className="absolute left-0 h-8 w-1 rounded-r bg-primary" />
          )}
          <LayoutDashboard
            aria-hidden
            className={`size-5 ${pathname === "/agent/dashboard" ? "text-primary" : ""}`}
            fill={pathname === "/agent/dashboard" ? "currentColor" : "none"}
          />
          Dashboard
        </Link>
        <Link
          href="/agent/my-tickets"
          onClick={onClose}
          className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 font-label-md text-label-md transition-all ${
            pathname === "/agent/my-tickets"
              ? "bg-primary-container font-bold text-on-primary"
              : "text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          <Ticket
            aria-hidden
            className="size-5"
            fill={pathname === "/agent/my-tickets" ? "currentColor" : "none"}
          />
          My Tickets
        </Link>
        <Link
          href="/agent/queue"
          onClick={onClose}
          className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 font-label-md text-label-md transition-all ${
            pathname === "/agent/queue"
              ? "bg-secondary-container font-bold text-on-secondary-container"
              : "text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          {pathname === "/agent/queue" && (
            <div className="absolute left-0 h-8 w-1 rounded-r bg-primary" />
          )}
          <List
            aria-hidden
            className={`size-5 ${pathname === "/agent/queue" ? "text-primary" : ""}`}
            fill={pathname === "/agent/queue" ? "currentColor" : "none"}
          />
          Queue
        </Link>
        <Link
          href="/agent/reports"
          onClick={onClose}
          className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 font-label-md text-label-md transition-all ${
            pathname === "/agent/reports"
              ? "bg-secondary-container font-bold text-on-secondary-container"
              : "text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          {pathname === "/agent/reports" && (
            <div className="absolute left-0 h-8 w-1 rounded-r bg-primary" />
          )}
          <BarChart
            aria-hidden
            className={`size-5 ${pathname === "/agent/reports" ? "text-primary" : ""}`}
            fill={pathname === "/agent/reports" ? "currentColor" : "none"}
          />
          Reports
        </Link>
      </nav>

      <div className="mt-auto space-y-4">
        <div className="space-y-1 border-t border-outline-variant pt-4">
          {userRole === "admin" && (
            <Link
              href="/admin/dashboard"
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-primary hover:bg-surface-container-high font-medium"
            >
              <ShieldCheck aria-hidden className="size-5" />
              <span className="text-label-md font-label-md font-medium">Admin Suite</span>
            </Link>
          )}
          <Link
            href="/agent/profile"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-on-surface-variant hover:bg-surface-container-high"
          >
            <Settings aria-hidden className="size-5" />
            <span className="text-label-md font-label-md font-medium">My Profile</span>
          </Link>
          <button
            onClick={(e) => {
              onClose?.();
              handleLogout(e);
            }}
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer text-left"
          >
            <LogOut aria-hidden className="size-5" />
            <span className="text-label-md font-label-md font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
