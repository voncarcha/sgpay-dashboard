'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardPageHeader } from './DashboardPageHeader';
import { cn } from '@/lib/utils/cn';
import { CircleNotchIcon } from '@phosphor-icons/react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, hasHydrated, setHasHydrated } = useAuthStore();
  const [isMounted, setIsMounted] = useState(false);

  // Check if we're on a public route (login page)
  const isLoginPage = pathname === '/login';

  // Mark component as mounted on client side
  useEffect(() => {
    setIsMounted(true);
    // Ensure hydration is marked as complete after mount
    if (!hasHydrated) {
      setHasHydrated(true);
    }
  }, [hasHydrated, setHasHydrated]);

  // Wait for hydration before making auth decisions
  useEffect(() => {
    if (!isMounted || !hasHydrated) return;

    // Redirect to login if not authenticated and not already on login page
    if (!isAuthenticated && !isLoginPage) {
      router.push('/login');
    }
  }, [isMounted, hasHydrated, isAuthenticated, isLoginPage, router]);

  // Show loading state while mounting, hydrating or checking auth
  if (!isMounted || !hasHydrated || (!isAuthenticated && !isLoginPage)) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <CircleNotchIcon className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't show sidebar/header on login page
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Show dashboard layout for authenticated users
  return (
    <div
      className={cn(
        'bg-background text-foreground',
        'h-screen overflow-hidden',
      )}
    >
      <div className="flex flex-col lg:flex-row h-full">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col overflow-hidden transition-all duration-200 ease-in-out min-w-0">
          <DashboardPageHeader />
          <div className="flex-1 overflow-hidden min-h-0">
            <div className="h-full overflow-y-auto">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

