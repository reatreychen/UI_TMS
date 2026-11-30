"use client";

import React from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { DashboardShell } from "../layout/DashboardShell";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      renderSidebar={({ mobileOpen, onClose }) => (
        <AdminSidebar mobileOpen={mobileOpen} onClose={onClose} />
      )}
      renderHeader={({ onMenuClick }) => (
        <AdminHeader onMenuClick={onMenuClick} />
      )}
    >
      {children}
    </DashboardShell>
  );
}
