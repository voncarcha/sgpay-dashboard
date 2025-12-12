'use client';

import { ReactNode } from 'react';
import { DotsThreeVerticalIcon } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

export interface ActionItem {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'destructive';
}

export interface ActionsDropdownProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  actions: ActionItem[];
}

export function ActionsDropdown({ isOpen, onToggle, onClose, actions }: ActionsDropdownProps) {
  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          'h-7 w-7 p-0 hover:bg-muted-foreground/10',
          isOpen && 'bg-muted-foreground/10',
        )}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        title="Actions"
      >
        <DotsThreeVerticalIcon className="h-4 w-4 text-muted-foreground" />
      </Button>

      {/* Actions Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop to close menu when clicking outside */}
          <div className="fixed inset-0 z-[99]" onClick={onClose} />
          <div className="absolute top-full left-0 mt-1 z-[100] min-w-[140px] bg-card border border-border rounded-md shadow-lg py-1">
            {actions.map((action, index) => (
              <button
                key={index}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors',
                  action.variant === 'destructive'
                    ? 'text-destructive hover:bg-destructive/10'
                    : 'text-foreground hover:bg-muted',
                )}
                onClick={() => {
                  action.onClick?.();
                  onClose();
                }}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export interface ActionsColumnProps {
  width: number;
  stickyLeft: number;
  isMenuOpen: boolean;
  children: ReactNode;
}

export function ActionsColumn({ width, stickyLeft, isMenuOpen, children }: ActionsColumnProps) {
  return (
    <div
      className={cn(
        'sticky flex items-center justify-center px-2 py-2.5 shrink-0 bg-card group-hover:bg-muted transition-colors border-r',
        isMenuOpen ? 'z-[100]' : 'z-20',
      )}
      style={{ width, left: stickyLeft }}
    >
      {children}
    </div>
  );
}

export interface ActionsColumnHeaderProps {
  width: number;
  stickyLeft: number;
}

export function ActionsColumnHeader({ width, stickyLeft }: ActionsColumnHeaderProps) {
  return (
    <div
      className="sticky z-40 flex items-center justify-center px-2 py-2.5 shrink-0 bg-muted dark:bg-muted border-r"
      style={{ width, left: stickyLeft }}
    >
      <span className="text-sm font-normal text-muted-foreground">Actions</span>
    </div>
  );
}

