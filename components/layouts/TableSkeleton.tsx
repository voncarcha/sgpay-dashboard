'use client';

import { TableHeader } from './TableHeader';

interface TableSkeletonProps {
  minWidth: number;
  columnWidths: Record<string, number>;
  rowCount?: number;
  showCheckbox?: boolean;
  showActions?: boolean;
}

export function TableSkeleton({
  minWidth,
  columnWidths,
  rowCount = 8,
  showCheckbox = true,
  showActions = true,
}: TableSkeletonProps) {
  const columns = Object.keys(columnWidths).filter(
    (key) => key !== 'spacer' && key !== 'name' && key !== 'title' && key !== 'actions',
  );
  const checkboxWidth = showCheckbox ? columnWidths.name || columnWidths.title || 260 : 0;
  const actionsWidth = showActions ? columnWidths.actions || 80 : 0;

  return (
    <div className="w-full" style={{ minWidth: `${minWidth}px` }}>
      {/* Table Header Skeleton */}
      <TableHeader>
        {showCheckbox && (
          <div
            className="sticky left-[-24px] z-40 flex gap-3 items-center px-3 py-2.5 shrink-0 bg-muted dark:bg-muted rounded-l"
            style={{ width: checkboxWidth }}
          >
            <div className="w-5 h-5 rounded border border-muted-foreground/40 bg-muted animate-pulse" />
            <div className="h-4 w-24 bg-muted animate-pulse rounded" />
          </div>
        )}
        {showActions && (
          <div
            className="sticky z-30 flex items-center justify-center px-3 py-2.5 shrink-0 bg-muted dark:bg-muted"
            style={{ width: actionsWidth, left: `${checkboxWidth - 24}px` }}
          >
            <div className="h-4 w-16 bg-muted/50 animate-pulse rounded" />
          </div>
        )}
        {columns.map((colKey) => (
          <div
            key={colKey}
            className="flex items-center px-3 py-2.5 shrink-0"
            style={{ width: columnWidths[colKey] }}
          >
            <div className="h-4 w-20 bg-muted animate-pulse rounded" />
          </div>
        ))}
        <div className="flex-1 rounded-r" style={{ minWidth: columnWidths.spacer || 20 }} />
      </TableHeader>

      {/* Table Rows Skeleton */}
      <div className="space-y-3 pb-3 pt-3">
        {Array.from({ length: rowCount }).map((_, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded flex items-stretch hover:bg-muted transition-colors group"
          >
            {showCheckbox && (
              <div
                className="sticky left-[-24px] z-20 flex gap-3 items-center px-3 py-2.5 shrink-0 bg-card group-hover:bg-muted transition-colors rounded-l"
                style={{ width: checkboxWidth }}
              >
                <div className="w-5 h-5 rounded border border-muted-foreground/40 bg-muted animate-pulse flex-shrink-0" />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="h-5 w-32 bg-muted animate-pulse rounded" />
                  <div className="h-4 w-40 bg-muted/50 animate-pulse rounded" />
                </div>
              </div>
            )}
            {showActions && (
              <div
                className="sticky z-10 flex items-center justify-center px-3 py-2.5 shrink-0 bg-card group-hover:bg-muted transition-colors"
                style={{ width: actionsWidth, left: `${checkboxWidth - 24}px` }}
              >
                <div className="h-6 w-6 bg-muted animate-pulse rounded" />
              </div>
            )}
            {columns.map((colKey) => (
              <div
                key={colKey}
                className="flex items-center px-3 py-2.5 shrink-0"
                style={{ width: columnWidths[colKey] }}
              >
                <div className="h-5 w-full bg-muted/50 animate-pulse rounded" />
              </div>
            ))}
            <div className="flex-1 rounded-r" style={{ minWidth: columnWidths.spacer || 20 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

