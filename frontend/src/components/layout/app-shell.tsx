import { BottomNav, SideNav } from "./nav";

/**
 * Responsive application shell.
 * Desktop (≥1024px): permanent left sidebar.
 * Mobile/tablet: sticky top bar (rendered per page) + bottom tab bar.
 */
export function AppShell({
  children,
  unreadMessages = 3,
  unreadNotifications = 3,
  wide = false,
}: {
  children: React.ReactNode;
  unreadMessages?: number;
  unreadNotifications?: number;
  wide?: boolean;
}) {
  return (
    <div className="min-h-dvh bg-background">
      <SideNav
        unreadMessages={unreadMessages}
        unreadNotifications={unreadNotifications}
      />
      <div className="lg:pl-64">
        <main
          className={
            wide
              ? "mx-auto w-full max-w-6xl"
              : "mx-auto w-full max-w-5xl"
          }
        >
          {children}
        </main>
        <div className="h-20 lg:hidden" aria-hidden />
      </div>
      <BottomNav unreadMessages={unreadMessages} />
    </div>
  );
}
