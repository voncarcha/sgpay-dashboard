'use client';

import { ReactNode, RefObject } from 'react';
import { CircleNotchIcon, PlusIcon } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { TableSkeleton } from './TableSkeleton';

export interface TableContainerProps {
  // Table dimensions
  minWidth: number;
  columnWidths?: Record<string, number>;

  // Loading state
  isLoading: boolean;
  loadingMessage?: string;

  // Error state
  error: Error | null;
  onRetry: () => void;
  errorMessage?: string;

  // Empty state
  isEmpty: boolean;
  emptyIcon: ReactNode;
  emptyMessage?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;

  // Infinite scroll
  loadMoreRef?: RefObject<HTMLDivElement>;
  isFetchingNextPage?: boolean;
  hasNextPage?: boolean;
  totalCount?: number;
  itemName?: string;

  // Content
  children: ReactNode;
}

export function TableContainer({
  // Table dimensions
  minWidth,
  columnWidths,

  // Loading state
  isLoading,
  loadingMessage = 'Loading...',

  // Error state
  error,
  onRetry,
  errorMessage,

  // Empty state
  isEmpty,
  emptyIcon,
  emptyMessage = 'No items found',
  emptyActionLabel,
  onEmptyAction,

  // Infinite scroll
  loadMoreRef,
  isFetchingNextPage = false,
  hasNextPage = false,
  totalCount = 0,
  itemName = 'items',

  // Content
  children,
}: TableContainerProps) {
  return (
    <div className="flex-1 overflow-auto px-6">
      {/* Loading State with Skeleton */}
      {isLoading && columnWidths ? (
        <TableSkeleton minWidth={minWidth} columnWidths={columnWidths} />
      ) : (
        <div className="w-full" style={{ minWidth: `${minWidth}px` }}>
          {/* Table Body */}
          <div className="space-y-3 pb-3">
            {/* Loading State (fallback when no columnWidths) */}
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <CircleNotchIcon className="h-8 w-8 animate-spin text-muted-foreground" />
                <span className="ml-2 text-muted-foreground">{loadingMessage}</span>
              </div>
            )}

            {/* Error State */}
            {error && !isLoading && (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-destructive mb-2">
                  {errorMessage ||
                    (error instanceof Error ? error.message : 'Failed to fetch data')}
                </p>
                <Button variant="outline" size="sm" onClick={onRetry}>
                  Try Again
                </Button>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !error && isEmpty && (
              <div className="flex flex-col items-center justify-center py-12">
                {emptyIcon}
                <p className="text-muted-foreground mb-2">{emptyMessage}</p>
                {emptyActionLabel && onEmptyAction && (
                  <Button onClick={onEmptyAction}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    {emptyActionLabel}
                  </Button>
                )}
              </div>
            )}

            {/* Table Content */}
            {!isLoading && !error && !isEmpty && children}

            {/* Infinite scroll trigger */}
            {loadMoreRef && <div ref={loadMoreRef} className="h-4" />}
          </div>

          {/* Loading more indicator */}
          {isFetchingNextPage && (
            <div className="flex items-center justify-center py-4">
              <CircleNotchIcon className="h-6 w-6 animate-spin text-muted-foreground" />
              <span className="ml-2 text-sm text-muted-foreground">Loading more...</span>
            </div>
          )}

          {/* End of list indicator */}
          {!hasNextPage && totalCount > 0 && !isLoading && (
            <div className="flex items-center justify-center py-4">
              <span className="text-sm text-muted-foreground">
                Showing all {totalCount} {itemName}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

