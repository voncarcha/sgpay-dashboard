'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import {
  HouseIcon,
  MagnifyingGlassIcon,
  BuildingIcon,
  WalletIcon,
  MoneyIcon,
  ChartBarIcon,
  MegaphoneIcon,
  ClockCounterClockwiseIcon,
  UploadSimpleIcon,
  UserGearIcon,
  UserPlusIcon,
  UsersIcon,
  ShieldCheckIcon,
  ListBulletsIcon,
  ListIcon as MenuIcon,
  XIcon,
  CaretDownIcon,
  CaretRightIcon,
} from '@phosphor-icons/react';
import { cn } from '@/lib/utils/cn';
import { useUIStore } from '@/store';

interface NavSubItem {
  href: string;
  label: string;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: NavSubItem[];
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Home', icon: HouseIcon },
  { href: '/search', label: 'Search', icon: MagnifyingGlassIcon },
  { href: '/merchant-accounts', label: 'Merchant Accounts', icon: BuildingIcon },
  { href: '/topup', label: 'Topup', icon: WalletIcon },
  { href: '/settlements', label: 'Settlements', icon: MoneyIcon },
  { href: '/balance-report', label: 'Balance Report', icon: ChartBarIcon },
  { href: '/announcement', label: 'Announcement', icon: MegaphoneIcon },
  { href: '/settlement-history', label: 'Settlement History', icon: ClockCounterClockwiseIcon },
  { href: '/batch-upload', label: 'Batch Upload Tool', icon: UploadSimpleIcon },
  {
    href: '/admin',
    label: 'Admin',
    icon: UserGearIcon,
    subItems: [
      { href: '/admin/create-staff', label: 'Create Staff' },
      { href: '/admin/staff-user', label: 'Staff User' },
      { href: '/admin/roles', label: 'Roles' },
      { href: '/admin/activity-log', label: 'Activity Log' },
    ],
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const { sidebarOpen, mobileSidebarOpen, toggleMobileSidebar } = useUIStore();

  const closeMenu = () => {
    // Close sidebar on mobile when navigating
    if (window.innerWidth < 1024) {
      toggleMobileSidebar();
    }
  };

  const toggleItem = (itemHref: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemHref]: !prev[itemHref],
    }));
  };

  return (
    <aside
      className={cn(
        'w-full border-b lg:border-b-0 lg:border-r border-border bg-card flex flex-col h-screen lg:h-screen overflow-hidden transition-all duration-200 ease-in-out',
        !mobileSidebarOpen && 'hidden lg:flex',
        mobileSidebarOpen && 'fixed lg:relative inset-0 z-50 lg:z-auto',
        sidebarOpen ? 'lg:w-[280px]' : 'lg:w-20',
      )}
    >
      <div
        className={cn(
          'flex items-center gap-2 flex-shrink-0',
          sidebarOpen ? 'p-6' : 'p-2',
          mobileSidebarOpen || sidebarOpen ? 'justify-between' : 'justify-center',
        )}
      >
        {(mobileSidebarOpen || sidebarOpen) && (
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <h1 className="text-xl font-semibold text-foreground">SGPay</h1>
          </div>
        )}
        <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
          <button
            onClick={toggleMobileSidebar}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-card text-foreground p-2 hover:bg-muted transition-colors cursor-pointer"
            aria-label="Toggle mobile sidebar"
            aria-expanded={mobileSidebarOpen}
          >
            {mobileSidebarOpen ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          'flex-1 min-h-0 overflow-hidden flex flex-col',
          !mobileSidebarOpen && 'hidden lg:flex',
        )}
      >
        <nav
          className={cn(
            'overflow-y-auto space-y-4 h-full overscroll-contain',
            sidebarOpen ? 'p-6' : 'p-2',
          )}
        >
          {navItems.map((item) => {
            const shouldShowLabels = mobileSidebarOpen || sidebarOpen;
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + '/');
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isItemExpanded = expandedItems[item.href] ?? false;

            return (
              <div key={item.href} className="relative group">
                {hasSubItems ? (
                  <button
                    onClick={() => toggleItem(item.href)}
                    className={cn(
                      'relative w-full flex items-center gap-2 p-2 rounded-lg transition-colors',
                      shouldShowLabels ? 'justify-start' : 'justify-center',
                      isActive
                        ? 'bg-[#F158220D] text-foreground'
                        : 'text-foreground hover:bg-muted/50',
                    )}
                    title={!shouldShowLabels ? item.label : undefined}
                  >
                    <Icon
                      className={cn(
                        'h-5 w-5',
                        'flex-shrink-0',
                        isActive ? 'text-primary' : 'text-foreground',
                      )}
                    />
                    {shouldShowLabels && (
                      <>
                        <span
                          className={cn(
                            'truncate text-sm leading-5 flex-1 text-left',
                            isActive
                              ? 'font-medium text-primary'
                              : 'font-normal text-foreground',
                          )}
                        >
                          {item.label}
                        </span>
                        {isItemExpanded ? (
                          <CaretDownIcon className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        ) : (
                          <CaretRightIcon className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        )}
                      </>
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={cn(
                      'relative w-full flex items-center gap-2 p-2 rounded-lg transition-colors',
                      shouldShowLabels ? 'justify-start' : 'justify-center',
                      isActive
                        ? 'bg-[#F158220D] text-foreground'
                        : 'text-foreground hover:bg-muted/50',
                    )}
                    title={!shouldShowLabels ? item.label : undefined}
                  >
                    <Icon
                      className={cn(
                        'h-5 w-5',
                        'flex-shrink-0',
                        isActive ? 'text-primary' : 'text-foreground',
                      )}
                    />
                    {shouldShowLabels && (
                      <span
                        className={cn(
                          'truncate text-sm leading-5 flex-1',
                          isActive
                            ? 'font-medium text-primary'
                            : 'font-normal text-foreground',
                        )}
                      >
                        {item.label}
                      </span>
                    )}
                  </Link>
                )}
                {/* Render sub-items when expanded */}
                {hasSubItems && isItemExpanded && shouldShowLabels && (
                  <div className="pl-7 space-y-1 mt-1">
                    {item.subItems!.map((subItem) => {
                      const isSubItemActive = pathname === subItem.href;

                      return (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={closeMenu}
                          className={cn(
                            'relative w-full flex items-center gap-2 p-2 rounded-lg transition-colors text-sm',
                            isSubItemActive
                              ? 'bg-[#F158220D] text-primary font-medium'
                              : 'text-foreground hover:bg-muted/50 font-normal',
                          )}
                        >
                          <span className="truncate leading-5">{subItem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

