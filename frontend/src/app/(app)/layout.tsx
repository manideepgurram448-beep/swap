import { AppShell } from "@/components/layout/app-shell";
import { AppLockGate } from "@/components/security/app-lock";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell>
      <AppLockGate>{children}</AppLockGate>
    </AppShell>
  );
}
