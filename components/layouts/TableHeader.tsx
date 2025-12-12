'use client';

import { ReactNode } from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface TableHeaderProps {
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function TableHeader({ children, breadcrumbs }: TableHeaderProps) {
  return (
    <div className="sticky top-0 z-30 bg-background">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="flex items-center gap-2 px-6 py-3 border-b border-border">
          {breadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              {index > 0 && (
                <span className="text-sm font-normal text-muted-foreground/40 leading-5">/</span>
              )}
              {crumb.href ? (
                <a
                  href={crumb.href}
                  className="px-3 py-1 rounded-2xl hover:bg-muted/50 transition-colors"
                >
                  <span
                    className={`text-sm font-normal leading-5 ${index === breadcrumbs.length - 1 ? 'text-foreground' : 'text-muted-foreground'}`}
                  >
                    {crumb.label}
                  </span>
                </a>
              ) : (
                <span
                  className={`px-3 py-1 text-sm font-normal leading-5 ${index === breadcrumbs.length - 1 ? 'text-foreground' : 'text-muted-foreground'}`}
                >
                  {crumb.label}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="bg-muted/40 dark:bg-muted/20 border border-border rounded flex items-center">
        {children}
      </div>
    </div>
  );
}

export interface TableHeaderColumnProps {
  width: number;
  sticky?: 'left' | 'right';
  stickyOffset?: number;
  showSortIcon?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
  className?: string;
  children: ReactNode;
}

export function TableHeaderColumn({
  width,
  sticky,
  stickyOffset = -24,
  // showSortIcon is available for future use
  showSortIcon: _showSortIcon = true,
  isFirst = false,
  isLast = false,
  className = '',
  children,
}: TableHeaderColumnProps) {
  const baseClasses = 'flex gap-2 items-center px-3 py-2.5 shrink-0';

  let stickyClasses = '';
  let styleObj: React.CSSProperties = { width };

  if (sticky === 'left') {
    stickyClasses = `sticky z-40 bg-muted dark:bg-muted ${isFirst ? 'rounded-l' : ''} ${!isLast ? 'border-r' : ''}`;
    styleObj = { ...styleObj, left: stickyOffset };
  } else if (sticky === 'right') {
    stickyClasses = `sticky z-40 bg-muted dark:bg-muted ${isLast ? 'rounded-r' : ''} border-l border-r`;
    styleObj = { ...styleObj, right: stickyOffset };
  }

  return (
    <div className={`${baseClasses} ${stickyClasses} ${className}`} style={styleObj}>
      <span className="text-sm font-normal text-muted-foreground">{children}</span>
    </div>
  );
}

export interface TableHeaderSpacerProps {
  minWidth?: number;
  isLast?: boolean;
}

export function TableHeaderSpacer({ minWidth = 20, isLast = true }: TableHeaderSpacerProps) {
  return <div className={`flex-1 ${isLast ? 'rounded-r' : ''}`} style={{ minWidth }} />;
}

