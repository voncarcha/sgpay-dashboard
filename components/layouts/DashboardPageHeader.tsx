'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  SunIcon,
  MoonIcon,
  BellIcon,
  MagnifyingGlassIcon,
  ListIcon,
  SidebarIcon,
  SignOutIcon,
} from '@phosphor-icons/react';
import { useUIStore, useAuthStore } from '@/store';

// Breadcrumb mapping based on routes
const breadcrumbMap: Record<string, { parent?: string; label: string }> = {
  '/dashboard': { label: 'Dashboard' },
  '/merchant-accounts': { label: 'Merchant Accounts' },
  '/topup': { label: 'Topup' },
  '/settlements': { label: 'Settlements' },
  '/balance-report': { label: 'Balance Report' },
  '/announcement': { label: 'Announcement' },
  '/settlement-history': { label: 'Settlement History' },
  '/batch-upload': { label: 'Batch Upload Tool' },
  '/admin': { label: 'Admin' },
  '/admin/create-staff': { parent: '/admin', label: 'Create Staff' },
  '/admin/staff-user': { parent: '/admin', label: 'Staff User' },
  '/admin/roles': { parent: '/admin', label: 'Roles' },
  '/admin/activity-log': { parent: '/admin', label: 'Activity Log' },
};

function getBreadcrumbData(pathname: string): {
  currentRoute: { parent?: string; label: string; path?: string } | null;
  parentRoute: { parent?: string; label: string; path?: string } | null;
} {
  const exactMatch = breadcrumbMap[pathname];
  if (exactMatch) {
    const parentRoute = exactMatch.parent ? breadcrumbMap[exactMatch.parent] : null;
    return {
      currentRoute: { ...exactMatch, path: pathname },
      parentRoute: parentRoute ? { ...parentRoute, path: exactMatch.parent } : null,
    };
  }

  return { currentRoute: null, parentRoute: null };
}

export function DashboardPageHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarOpen, toggleSidebar, mobileSidebarOpen, toggleMobileSidebar, theme, setTheme } =
    useUIStore();
  const { logout } = useAuthStore();

  // Get breadcrumb data
  const { currentRoute, parentRoute } = getBreadcrumbData(pathname);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="border-b-[0.5px] border-border px-6 py-5 flex items-center justify-between bg-card transition-all duration-200 ease-in-out">
      {/* Left Side: Icons + Breadcrumb */}
      <div className="flex items-center gap-2">
        {/* Icon Buttons */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <button
              onClick={toggleSidebar}
              className="inline-flex items-center justify-center bg-card text-foreground p-2 hover:bg-muted transition-colors cursor-pointer"
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <SidebarIcon className="h-6 w-6" /> : <ListIcon className="h-6 w-6" />}
            </button>
          </div>
          <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
            <button
              onClick={toggleMobileSidebar}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-card text-foreground p-2 hover:bg-muted transition-colors cursor-pointer"
              aria-label="Toggle mobile sidebar"
              aria-expanded={mobileSidebarOpen}
            >
              {mobileSidebarOpen ? (
                <SidebarIcon className="h-4 w-4" />
              ) : (
                <ListIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Breadcrumb */}
        {currentRoute && (
          <div className="flex items-center gap-2">
            {/* Show parent route label */}
            {parentRoute && (
              <>
                <a
                  href={parentRoute.path || currentRoute.parent || '/'}
                  className="px-3 py-1 rounded-2xl hover:bg-muted/50 transition-colors"
                >
                  <span className="text-sm font-normal text-muted-foreground leading-5">
                    {parentRoute.label}
                  </span>
                </a>
                <span className="text-sm font-normal text-muted-foreground/40 leading-5">/</span>
              </>
            )}
            {/* Show current route label */}
            <span className="px-3 py-1 rounded-2xl">
              <span className="text-sm font-normal text-foreground leading-5">
                {currentRoute.label}
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Right Side: Icons + Search */}
      <div className="flex items-center gap-5">
        {/* Utility Icons */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="inline-flex items-center justify-center min-h-[28px] min-w-[28px] p-1 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <MoonIcon className="h-5 w-5 text-foreground" />
            ) : (
              <SunIcon className="h-5 w-5 text-foreground" />
            )}
          </button>
          <button
            className="inline-flex items-center justify-center min-h-[28px] min-w-[28px] p-1 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <BellIcon className="h-5 w-5 text-foreground" />
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center min-h-[28px] min-w-[28px] p-1 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer"
            aria-label="Logout"
            title="Logout"
          >
            <SignOutIcon className="h-5 w-5 text-foreground" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-muted/40 dark:bg-muted/20 flex items-center gap-1 px-4 py-2 rounded w-[232px]">
          <MagnifyingGlassIcon className="h-4 w-4 text-muted-foreground/50 dark:text-muted-foreground/30 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search"
            className="flex-1 bg-transparent border-0 outline-0 text-sm text-foreground placeholder:text-muted-foreground/50 dark:placeholder:text-muted-foreground/30 leading-5"
          />
        </div>
      </div>
    </div>
  );
}

