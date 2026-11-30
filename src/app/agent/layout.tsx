import { AgentShell } from "@/src/components/agent/AgentShell";
import { ProtectedRoute } from "@/src/components/auth/ProtectedRoute";

export const metadata = {
  title: "Agent Console | Kinetic TMS",
  description: "Agent interface for Kinetic Ticket Management System",
};

export default function AgentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["agent", "admin"]}>
      <AgentShell>{children}</AgentShell>
    </ProtectedRoute>
  );
}
