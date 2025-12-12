"use client";

import { useState, useMemo } from "react";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  XIcon,
  TrashIcon,
  CaretUpIcon,
  CaretDownIcon,
  BuildingIcon,
  PencilSimpleIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { TableContainer } from "@/components/layouts/TableContainer";
import { TableHeader } from "@/components/layouts/TableHeader";
import {
  ActionsDropdown,
  ActionsColumn,
  ActionsColumnHeader,
  type ActionItem,
} from "@/components/layouts/ActionsDropdown";

// Mock data
interface MerchantAccount {
  id: string;
  name: string;
  email: string;
  accountId: string;
  status: "Active" | "Inactive" | "Pending";
  balance: number;
  createdAt: string;
}

const mockMerchants: MerchantAccount[] = [
  {
    id: "1",
    name: "Acme Corporation",
    email: "contact@acme.com",
    accountId: "ACC-001",
    status: "Active",
    balance: 125000.5,
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    name: "Tech Solutions Ltd",
    email: "info@techsolutions.com",
    accountId: "ACC-002",
    status: "Active",
    balance: 87500.25,
    createdAt: "2024-02-20T14:15:00Z",
  },
  {
    id: "3",
    name: "Global Trading Co",
    email: "hello@globaltrading.com",
    accountId: "ACC-003",
    status: "Pending",
    balance: 0,
    createdAt: "2024-03-10T09:00:00Z",
  },
  {
    id: "4",
    name: "Digital Services Inc",
    email: "support@digitalservices.com",
    accountId: "ACC-004",
    status: "Active",
    balance: 250000.75,
    createdAt: "2024-01-05T11:20:00Z",
  },
  {
    id: "5",
    name: "Retail Partners",
    email: "contact@retailpartners.com",
    accountId: "ACC-005",
    status: "Inactive",
    balance: 5000.0,
    createdAt: "2023-12-01T16:45:00Z",
  },
];

const COLUMN_WIDTHS = {
  name: 260,
  actions: 80,
  accountId: 150,
  status: 120,
  balance: 150,
  createdAt: 180,
  spacer: 20,
} as const;

const TABLE_MIN_WIDTH = Object.values(COLUMN_WIDTHS).reduce(
  (sum, w) => sum + w,
  0
);
const ACTIONS_STICKY_LEFT = COLUMN_WIDTHS.name - 24;

const STATUS_COLORS = {
  Active: {
    bg: "bg-[#eef5f0] dark:bg-[#1a3a2a]",
    text: "text-[#589e67] dark:text-[#6bb87a]",
    dot: "bg-[#589e67] dark:bg-[#6bb87a]",
  },
  Inactive: {
    bg: "bg-[#f5f5f5] dark:bg-[#2a2a2a]",
    text: "text-[#666666] dark:text-[#999999]",
    dot: "bg-[#666666] dark:bg-[#999999]",
  },
  Pending: {
    bg: "bg-[#fbf4ec] dark:bg-[#3a2e1a]",
    text: "text-[#d28e3d] dark:text-[#e5a85a]",
    dot: "bg-[#d28e3d] dark:bg-[#e5a85a]",
  },
} as const;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const datePart = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timePart = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} ${timePart}`;
}

export default function MerchantAccountsPage() {
  const [searchInput, setSearchInput] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [openActionMenuId, setOpenActionMenuId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);

  const searchQuery = useMemo(
    () => searchInput.trim().toLowerCase(),
    [searchInput]
  );

  const filteredMerchants = useMemo(() => {
    let filtered = mockMerchants;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (merchant) =>
          merchant.name.toLowerCase().includes(searchQuery) ||
          merchant.email.toLowerCase().includes(searchQuery) ||
          merchant.accountId.toLowerCase().includes(searchQuery)
      );
    }

    // Sort
    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        let aVal: any = a[sortBy as keyof MerchantAccount];
        let bVal: any = b[sortBy as keyof MerchantAccount];

        if (sortBy === "balance") {
          aVal = a.balance;
          bVal = b.balance;
        } else if (sortBy === "createdAt") {
          aVal = new Date(a.createdAt).getTime();
          bVal = new Date(b.createdAt).getTime();
        } else {
          aVal = String(aVal || "").toLowerCase();
          bVal = String(bVal || "").toLowerCase();
        }

        if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
        if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [searchQuery, sortBy, sortOrder]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    setSelectedIds(new Set(filteredMerchants.map((m) => m.id)));
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  const allVisibleSelected =
    filteredMerchants.length > 0 &&
    filteredMerchants.every((m) => selectedIds.has(m.id));

  const handleToggleSelectAll = () => {
    if (allVisibleSelected) {
      clearSelection();
    } else {
      selectAll();
    }
  };

  const handleSort = (column: string) => {
    if (sortBy === column) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else if (sortOrder === "desc") {
        setSortBy(null);
        setSortOrder(null);
      }
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const toggleActionMenu = (id: string) => {
    setOpenActionMenuId(openActionMenuId === id ? null : id);
  };

  const closeActionMenu = () => {
    setOpenActionMenuId(null);
  };

  const getActionsForMerchant = (merchantId: string): ActionItem[] => {
    return [
      {
        label: "Edit",
        icon: <PencilSimpleIcon className="h-4 w-4 text-muted-foreground" />,
        onClick: () => {
          // TODO: Implement edit
          console.log("Edit merchant", merchantId);
        },
      },
      {
        label: "Delete",
        icon: <TrashIcon className="h-4 w-4" />,
        variant: "destructive",
        onClick: () => {
          // TODO: Implement delete
          console.log("Delete merchant", merchantId);
        },
      },
    ];
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded">
            <BuildingIcon className="h-6 w-6 text-foreground" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground leading-8">
            Merchant Accounts
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="bg-muted/40 dark:bg-muted/20 flex items-center gap-2 px-4 py-2 rounded-lg w-[232px] relative">
            <MagnifyingGlassIcon className="h-4 w-4 text-muted-foreground/50 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className={cn(
                "flex-1 bg-transparent border-0 outline-0 text-sm text-foreground placeholder:text-muted-foreground/50 leading-6",
                searchInput && "pr-6"
              )}
            />
            {searchInput && (
              <button
                onClick={() => setSearchInput("")}
                className="absolute right-2 flex items-center justify-center w-4 h-4 rounded hover:bg-muted/50 transition-colors"
              >
                <XIcon className="h-3 w-3 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Add New Button */}
          <Button
            onClick={() => {
              // TODO: Implement add
              console.log("Add new merchant");
            }}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 gap-2"
          >
            <PlusIcon className="h-4 w-4" />
            <span className="text-sm font-medium">Add New Merchant</span>
          </Button>
        </div>
      </div>

      {/* Table */}
      <TableContainer
        minWidth={TABLE_MIN_WIDTH}
        columnWidths={COLUMN_WIDTHS}
        isLoading={false}
        loadingMessage="Loading merchants..."
        error={null}
        onRetry={() => {}}
        isEmpty={filteredMerchants.length === 0}
        emptyIcon={
          <BuildingIcon className="h-12 w-12 text-muted-foreground mb-4" />
        }
        emptyMessage="No merchants found"
        emptyActionLabel="Add your first merchant"
        onEmptyAction={() => {
          // TODO: Implement add
          console.log("Add new merchant");
        }}
      >
        <TableHeader>
          <div
            className="sticky left-[-24px] z-40 flex gap-3 items-center px-3 py-2.5 shrink-0 bg-muted dark:bg-muted rounded-l"
            style={{ width: COLUMN_WIDTHS.name }}
          >
            <button
              type="button"
              onClick={handleToggleSelectAll}
              aria-label={allVisibleSelected ? "Deselect all" : "Select all"}
              className="relative w-5 h-5 rounded border border-muted-foreground/40 bg-card dark:bg-background flex items-center justify-center hover:bg-muted transition-colors flex-shrink-0"
            >
              {allVisibleSelected && (
                <div className="absolute inset-[4.17%] bg-primary rounded" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleSort("name")}
              className="flex gap-2 items-center hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span className="text-sm font-normal text-muted-foreground">
                Name
              </span>
              {sortBy === "name" ? (
                sortOrder === "asc" ? (
                  <CaretUpIcon className="h-3.5 w-3.5 text-foreground" />
                ) : (
                  <CaretDownIcon className="h-3.5 w-3.5 text-foreground" />
                )
              ) : (
                <CaretUpIcon className="h-3.5 w-3.5 text-muted-foreground/60" />
              )}
            </button>
          </div>
          <ActionsColumnHeader
            width={COLUMN_WIDTHS.actions}
            stickyLeft={ACTIONS_STICKY_LEFT}
          />
          <div
            className={cn(
              "flex gap-2 items-center px-3 py-2.5 shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            )}
            style={{ width: COLUMN_WIDTHS.accountId }}
            onClick={() => handleSort("accountId")}
          >
            <span className="text-sm font-normal text-muted-foreground">
              Account ID
            </span>
            {sortBy === "accountId" ? (
              sortOrder === "asc" ? (
                <CaretUpIcon className="h-3.5 w-3.5 text-foreground" />
              ) : (
                <CaretDownIcon className="h-3.5 w-3.5 text-foreground" />
              )
            ) : (
              <CaretUpIcon className="h-3.5 w-3.5 text-muted-foreground/60" />
            )}
          </div>
          <div
            className="flex gap-2 items-center px-3 py-2.5 shrink-0"
            style={{ width: COLUMN_WIDTHS.status }}
          >
            <span className="text-sm font-normal text-muted-foreground">
              Status
            </span>
          </div>
          <div
            className={cn(
              "flex gap-2 items-center px-3 py-2.5 shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            )}
            style={{ width: COLUMN_WIDTHS.balance }}
            onClick={() => handleSort("balance")}
          >
            <span className="text-sm font-normal text-muted-foreground">
              Balance
            </span>
            {sortBy === "balance" ? (
              sortOrder === "asc" ? (
                <CaretUpIcon className="h-3.5 w-3.5 text-foreground" />
              ) : (
                <CaretDownIcon className="h-3.5 w-3.5 text-foreground" />
              )
            ) : (
              <CaretUpIcon className="h-3.5 w-3.5 text-muted-foreground/60" />
            )}
          </div>
          <div
            className={cn(
              "flex gap-2 items-center px-3 py-2.5 shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            )}
            style={{ width: COLUMN_WIDTHS.createdAt }}
            onClick={() => handleSort("createdAt")}
          >
            <span className="text-sm font-normal text-muted-foreground">
              Created Date
            </span>
            {sortBy === "createdAt" ? (
              sortOrder === "asc" ? (
                <CaretUpIcon className="h-3.5 w-3.5 text-foreground" />
              ) : (
                <CaretDownIcon className="h-3.5 w-3.5 text-foreground" />
              )
            ) : (
              <CaretUpIcon className="h-3.5 w-3.5 text-muted-foreground/60" />
            )}
          </div>
          <div
            className="flex-1 rounded-r"
            style={{ minWidth: COLUMN_WIDTHS.spacer }}
          />
        </TableHeader>

        {filteredMerchants.map((merchant) => {
          const statusStyle = STATUS_COLORS[merchant.status];

          return (
            <div
              key={merchant.id}
              className="bg-card border border-border rounded flex items-stretch hover:bg-muted transition-colors group"
            >
              <div
                className="sticky left-[-24px] z-20 flex gap-3 items-center px-3 py-2.5 shrink-0 bg-card group-hover:bg-muted transition-colors rounded-l"
                style={{ width: COLUMN_WIDTHS.name }}
              >
                <button
                  type="button"
                  onClick={() => toggleSelect(merchant.id)}
                  aria-label={
                    selectedIds.has(merchant.id)
                      ? `Deselect ${merchant.name}`
                      : `Select ${merchant.name}`
                  }
                  className="relative w-5 h-5 rounded border border-muted-foreground/40 bg-card dark:bg-background flex items-center justify-center hover:bg-muted transition-colors flex-shrink-0"
                >
                  {selectedIds.has(merchant.id) && (
                    <div className="absolute inset-[4.17%] bg-primary rounded" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium text-foreground truncate leading-5"
                    title={merchant.name}
                  >
                    {merchant.name}
                  </p>
                  <p
                    className="text-sm font-normal text-muted-foreground truncate leading-5"
                    title={merchant.email}
                  >
                    {merchant.email}
                  </p>
                </div>
              </div>

              <ActionsColumn
                width={COLUMN_WIDTHS.actions}
                stickyLeft={ACTIONS_STICKY_LEFT}
                isMenuOpen={openActionMenuId === merchant.id}
              >
                <ActionsDropdown
                  isOpen={openActionMenuId === merchant.id}
                  onToggle={() => toggleActionMenu(merchant.id)}
                  onClose={closeActionMenu}
                  actions={getActionsForMerchant(merchant.id)}
                />
              </ActionsColumn>

              <div
                className="flex items-center px-3 py-2.5 shrink-0"
                style={{ width: COLUMN_WIDTHS.accountId }}
              >
                <p
                  className="text-sm text-foreground truncate"
                  title={merchant.accountId}
                >
                  {merchant.accountId}
                </p>
              </div>

              <div
                className="flex items-center px-3 shrink-0"
                style={{ width: COLUMN_WIDTHS.status }}
              >
                <div
                  className={cn(
                    "flex gap-2 items-center px-2 py-2.5 rounded-full h-[20px]",
                    statusStyle.bg
                  )}
                >
                  <div className="flex items-center gap-1">
                    <div
                      className={cn("w-2 h-2 rounded-full", statusStyle.dot)}
                    />
                    <span
                      className={cn("text-xs font-medium", statusStyle.text)}
                    >
                      {merchant.status}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="flex items-center px-3 py-2.5 shrink-0"
                style={{ width: COLUMN_WIDTHS.balance }}
              >
                <p className="text-sm text-foreground">
                  $
                  {merchant.balance.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div
                className="flex items-center px-3 py-2.5 shrink-0"
                style={{ width: COLUMN_WIDTHS.createdAt }}
              >
                <p
                  className="text-sm text-foreground truncate"
                  title={formatDate(merchant.createdAt)}
                >
                  {formatDate(merchant.createdAt)}
                </p>
              </div>

              <div
                className="flex-1 rounded-r"
                style={{ minWidth: COLUMN_WIDTHS.spacer }}
              />
            </div>
          );
        })}
      </TableContainer>
    </div>
  );
}
