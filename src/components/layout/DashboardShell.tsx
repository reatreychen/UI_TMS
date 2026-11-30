"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface DashboardShellProps {
  children: React.ReactNode;
  renderSidebar: (props: { mobileOpen: boolean; onClose: () => void }) => React.ReactNode;
  renderHeader: (props: { onMenuClick: () => void }) => React.ReactNode;
}

/**
 * Shared responsive shell for Admin and Agent portals:
 * fixed 280px sidebar on lg+ viewports, slide-over drawer on mobile phones/tablets.
 */
export function DashboardShell({
  children,
  renderSidebar,
  renderHeader,
}: DashboardShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-background text-on-background font-sans selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-[35] bg-on-surface/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {renderSidebar({
        mobileOpen: mobileMenuOpen,
        onClose: () => setMobileMenuOpen(false),
      })}

      {renderHeader({
        onMenuClick: () => setMobileMenuOpen((prev) => !prev),
      })}

      <main className="ml-0 lg:ml-[280px] p-4 sm:p-gutter max-w-[1440px] min-h-[calc(100vh-64px)] transition-all">
        {children}
      </main>
    </div>
  );
}
