import { useState, type ReactNode } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface FilterConfig {
  id: string;
  label: string;
  icon?: ReactNode;
  options: { label: string; value: string }[];
}

export interface DataTableProps<TData, TValue = any> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchPlaceholder?: string;
  searchColumnId?: string;
  filters?: FilterConfig[];
  onExport?: () => void;
  pageSize?: number;
  showSearch?: boolean;
  pageSizeOptions?: number[];
  recordLabel?: string;
  toolbarContent?: ReactNode;
  className?: string;
}

export function DataTable<TData, TValue = any>({
  columns,
  data,
  searchPlaceholder = "Search Athlete...",
  searchColumnId,
  filters = [],
  onExport,
  pageSize = 10,
  showSearch = true,
  pageSizeOptions,
  recordLabel = "Sessions",
  toolbarContent,
  className,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    // 🔍 Global search across all fields (Case-insensitive)
    globalFilterFn: (row, _columnId, filterValue) => {
      const search = String(filterValue).toLowerCase().trim();
      if (!search) return true;
      return Object.values(row.original as object).some((val) =>
        String(val ?? "")
          .toLowerCase()
          .includes(search),
      );
    },
    initialState: {
      pagination: {
        pageSize,
      },
    },
  });

  const totalRows = table.getFilteredRowModel().rows.length;
  const pageIndex = table.getState().pagination.pageIndex;
  const currentPageSize = table.getState().pagination.pageSize;
  const startRow = totalRows > 0 ? pageIndex * currentPageSize + 1 : 0;
  const endRow = Math.min((pageIndex + 1) * currentPageSize, totalRows);
  const pageCount = table.getPageCount() || 1;

  // CSV Export Helper
  const handleExportCSV = () => {
    if (onExport) {
      onExport();
      return;
    }

    const rows = table.getFilteredRowModel().rows.map((r) => r.original);
    if (!rows.length) return;

    const headers = Object.keys(rows[0] as object).join(",");
    const csvContent = [
      headers,
      ...rows.map((row) =>
        Object.values(row as object)
          .map((val) => `"${String(val ?? "").replace(/"/g, '""')}"`)
          .join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "table_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={cn("space-y-4 font-sans", className)}>
      {/* 1. FILTER & SEARCH TOOLBAR */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search Bar */}
        {showSearch && (
          <div className="relative flex-1 min-w-[220px] max-w-xs">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder={searchPlaceholder}
              value={
                searchColumnId
                  ? ((table
                      .getColumn(searchColumnId)
                      ?.getFilterValue() as string) ?? "")
                  : (globalFilter ?? "")
              }
              onChange={(e) => {
                if (searchColumnId) {
                  table
                    .getColumn(searchColumnId)
                    ?.setFilterValue(e.target.value);
                } else {
                  setGlobalFilter(e.target.value);
                }
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white dark:bg-card pl-10 text-xs shadow-2xs placeholder:text-slate-400 focus-visible:ring-primary/20"
            />
          </div>
        )}

        {toolbarContent}

        {pageSizeOptions && (
          <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-muted-foreground">
            Show
            <select
              aria-label="Entries per page"
              value={currentPageSize}
              onChange={(event) => {
                table.setPageSize(Number(event.target.value));
                table.setPageIndex(0);
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 dark:bg-card dark:border-border dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            entries
          </label>
        )}

        {/* Dynamic Filter Dropdowns */}
        {filters.map((f) => {
          const col = table.getColumn(f.id);
          const currentValue = (col?.getFilterValue() as string) ?? "all";

          return (
            <div key={f.id} className="relative min-w-[140px]">
              {f.icon && (
                <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  {f.icon}
                </div>
              )}
              <select
                value={currentValue}
                onChange={(e) => {
                  const val = e.target.value;
                  col?.setFilterValue(val === "all" ? undefined : val);
                }}
                className={cn(
                  "h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white dark:bg-card dark:border-border pr-8 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer",
                  f.icon ? "pl-9" : "pl-3.5",
                )}
              >
                <option value="all">{f.label}</option>
                {f.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>
          );
        })}

        {/* Export Button */}
        <Button
          variant="outline"
          onClick={handleExportCSV}
          className="ml-auto h-11 gap-1.5 rounded-xl border-[#e9d5ff] bg-[#faf5ff] hover:bg-[#f3e8ff] dark:bg-card dark:border-border text-[#7c3aed] dark:text-[#a855f7] px-4 text-xs font-bold shadow-2xs cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export</span>
        </Button>
      </div>

      {/* 2. DATA TABLE CARD */}
      <Card className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-border/80 bg-white dark:bg-card shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            {/* Table Header with Sorting Handler */}
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr
                  key={headerGroup.id}
                  className="border-b border-slate-200 dark:border-border bg-[#eef2f6] dark:bg-muted/40 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      onClick={header.column.getToggleSortingHandler()}
                      className={cn(
                        "px-5 py-4",
                        header.column.getCanSort()
                          ? "cursor-pointer select-none hover:bg-slate-200/70 dark:hover:bg-muted/60 transition-colors"
                          : "",
                      )}
                    >
                      <div className="flex items-center gap-1.5">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}

                        {/* 🔼🔽 Sort Indicator Icon */}
                        {header.column.getCanSort() && (
                          <span className="shrink-0 text-slate-400">
                            {{
                              asc: (
                                <ArrowUp className="h-3.5 w-3.5 text-[#0284c7]" />
                              ),
                              desc: (
                                <ArrowDown className="h-3.5 w-3.5 text-[#0284c7]" />
                              ),
                            }[header.column.getIsSorted() as string] ?? (
                              <ArrowUpDown className="h-3 w-3 opacity-40 hover:opacity-100" />
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-100 dark:divide-border/60">
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-muted/30 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-5 py-4">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="py-12 text-center text-xs text-slate-400 font-medium"
                  >
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 3. PAGINATION FOOTER */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200/80 dark:border-border px-5 py-3.5 text-xs text-slate-500 dark:text-muted-foreground">
          <p>
            Showing{" "}
            <strong className="text-slate-800 dark:text-foreground">
              {startRow}
            </strong>{" "}
            to{" "}
            <strong className="text-slate-800 dark:text-foreground">
              {endRow}
            </strong>{" "}
            of{" "}
            <strong className="text-slate-800 dark:text-foreground">
              {totalRows}
            </strong>{" "}
            {recordLabel}
          </p>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous page"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
              className="h-8 w-8 rounded-lg border-slate-200 dark:border-border cursor-pointer disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {Array.from({ length: pageCount }, (_, i) => i).map((page) => {
              const isCurrent = pageIndex === page;
              return (
                <Button
                  key={page}
                  size="sm"
                  variant={isCurrent ? "default" : "outline"}
                  aria-label={`Page ${page + 1}`}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => table.setPageIndex(page)}
                  className={cn(
                    "h-8 w-8 rounded-lg p-0 text-xs font-bold cursor-pointer",
                    isCurrent
                      ? "bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs"
                      : "border-slate-200 dark:border-border hover:bg-slate-50 text-slate-700 dark:text-slate-200",
                  )}
                >
                  {page + 1}
                </Button>
              );
            })}

            <Button
              variant="outline"
              size="icon"
              aria-label="Next page"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
              className="h-8 w-8 rounded-lg border-slate-200 dark:border-border cursor-pointer disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
