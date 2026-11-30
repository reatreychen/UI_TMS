import React from "react";
import { AdminShell } from "@/src/components/admin/AdminShell";
import { ProtectedRoute } from "@/src/components/auth/ProtectedRoute";

export const metadata = {
  title: "Kinetic Enterprise TMS - Admin Dashboard",
  description: "Admin portal and real-time performance telemetry for Kinetic Enterprise TMS.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminShell>{children}</AdminShell>
    </ProtectedRoute>
  );
}
