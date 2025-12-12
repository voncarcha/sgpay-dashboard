'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store';
import { CircleNotchIcon } from '@phosphor-icons/react';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, hasHydrated, setHasHydrated } = useAuthStore();
  const [isMounted, setIsMounted] = useState(false);

  // Mark component as mounted on client side
  useEffect(() => {
    setIsMounted(true);
    // Ensure hydration is marked as complete after mount
    if (!hasHydrated) {
      setHasHydrated(true);
    }
  }, [hasHydrated, setHasHydrated]);

  useEffect(() => {
    if (!isMounted || !hasHydrated) return;

    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  }, [isMounted, hasHydrated, isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <CircleNotchIcon className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

