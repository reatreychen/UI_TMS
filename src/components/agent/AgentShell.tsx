"use client";

import React from "react";
import { AgentSidebar } from "./AgentSidebar";
import { AgentTopNav } from "./AgentTopNav";
import { DashboardShell } from "../layout/DashboardShell";

export function AgentShell({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      renderSidebar={({ mobileOpen, onClose }) => (
        <AgentSidebar mobileOpen={mobileOpen} onClose={onClose} />
      )}
      renderHeader={({ onMenuClick }) => (
        <AgentTopNav onMenuClick={onMenuClick} />
      )}
    >
      {children}
    </DashboardShell>
  );
}
