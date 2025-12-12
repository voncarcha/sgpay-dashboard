'use client';

import { ReactNode } from 'react';
import {
  FunnelIcon,
  TrashIcon,
  ListIcon,
  SquaresFourIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  CircleNotchIcon,
  XIcon,
} from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

export interface TableLayoutProps {
  // Header
  title: string;

  // Search
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchClear: () => void;
  isSearching?: boolean;

  // Filter
  activeFilterCount?: number;
  activeFilterLabels?: string[];
  onFilterClick: () => void;
  onFilterReset?: () => void;

  // Delete
  selectedCount: number;
  onDeleteClick: () => void;

  // View Mode
  viewMode?: 'list' | 'grid';
  onViewModeChange?: (mode: 'list' | 'grid') => void;
  showViewToggle?: boolean;

  // Add Button
  addButtonLabel: string;
  onAddClick: () => void;

  // Content
  children: ReactNode;
}

export function TableLayout({
  // Header
  title,

  // Search
  searchPlaceholder = 'Search...',
  searchValue,
  onSearchChange,
  onSearchClear,
  isSearching = false,

  // Filter
  activeFilterCount = 0,
  activeFilterLabels = [],
  onFilterClick,
  onFilterReset,

  // Delete
  selectedCount,
  onDeleteClick,

  // View Mode
  viewMode = 'list',
  onViewModeChange,
  showViewToggle = true,

  // Add Button
  addButtonLabel,
  onAddClick,

  // Content
  children,
}: TableLayoutProps) {
  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5">
        <h1 className="text-2xl font-medium text-foreground leading-8">{title}</h1>

        <div className="flex items-center gap-4">
          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className={cn('h-7 px-2 gap-1 relative', activeFilterCount > 0 && 'text-primary')}
              onClick={onFilterClick}
            >
              <FunnelIcon className="h-4 w-4" />
              <span className="text-sm">Filter</span>
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-semibold text-primary-foreground bg-primary rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 gap-1"
              onClick={onDeleteClick}
              disabled={selectedCount === 0}
            >
              <TrashIcon className="h-4 w-4" />
              <span className="text-sm">Delete</span>
            </Button>
          </div>

          {/* View Toggle */}
          {showViewToggle && onViewModeChange && (
            <div className="flex items-center border border-border rounded">
              <button
                onClick={() => onViewModeChange('list')}
                className={cn(
                  'p-2 h-10 w-10 flex items-center justify-center rounded-l',
                  viewMode === 'list'
                    ? 'bg-background border-r border-border'
                    : 'bg-transparent hover:bg-muted/50',
                )}
              >
                <ListIcon className="h-4 w-4 text-foreground" />
              </button>
              <button
                onClick={() => onViewModeChange('grid')}
                className={cn(
                  'p-2 h-10 w-10 flex items-center justify-center rounded-r',
                  viewMode === 'grid' ? 'bg-background' : 'bg-transparent hover:bg-muted/50',
                )}
              >
                <SquaresFourIcon className="h-4 w-4 text-foreground" />
              </button>
            </div>
          )}

          {/* Search */}
          <div className="bg-muted/40 dark:bg-muted/20 flex items-center gap-1 px-4 py-2 rounded w-[232px] relative">
            {isSearching ? (
              <CircleNotchIcon className="h-4 w-4 animate-spin text-muted-foreground/50 dark:text-muted-foreground/30 flex-shrink-0" />
            ) : (
              <MagnifyingGlassIcon className="h-4 w-4 text-muted-foreground/50 dark:text-muted-foreground/30 flex-shrink-0" />
            )}
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className={cn(
                'flex-1 bg-transparent border-0 outline-0 text-sm text-foreground placeholder:text-muted-foreground/50 dark:placeholder:text-muted-foreground/30 leading-6',
                searchValue && 'pr-6',
              )}
            />
            {searchValue && (
              <button
                onClick={onSearchClear}
                className="absolute right-2 flex items-center justify-center w-4 h-4 rounded hover:bg-muted/50 transition-colors"
                aria-label="Clear search"
              >
                <XIcon className="h-3 w-3 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Separator */}
          <div className="h-10 w-px bg-border" />

          {/* Add Button */}
          <Button
            onClick={onAddClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 gap-2"
          >
            <PlusIcon className="h-4 w-4" />
            <span className="text-sm font-medium">{addButtonLabel}</span>
          </Button>
        </div>
      </div>

      {/* Active Filters Notification */}
      {activeFilterCount > 0 && (
        <div className="px-6 pb-3">
          <div className="flex items-center gap-2 p-3 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-lg">
            <FunnelIcon className="h-4 w-4 text-primary flex-shrink-0" />
            <div className="flex-1 flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-foreground">Active filters:</span>
              {activeFilterLabels.map((label, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full"
                >
                  {label}
                </span>
              ))}
            </div>
            {onFilterReset && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-muted-foreground hover:text-foreground"
                onClick={onFilterReset}
              >
                <XIcon className="h-3 w-3 mr-1" />
                <span className="text-xs">Clear all</span>
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      {children}
    </div>
  );
}

