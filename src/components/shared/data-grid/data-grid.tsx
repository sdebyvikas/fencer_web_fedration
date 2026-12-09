import { useState, useRef, useCallback, useEffect, type ReactNode } from "react";
import { AgGridReact } from "ag-grid-react";
import type {
    ColDef,
    GridApi,
    GridReadyEvent,
    RowClickedEvent,
    GridOptions,
} from "ag-grid-community";
import {
    Search,
    Download,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppearanceStore } from "@/features/settings/store/appearance.store";
import { cn } from "@/lib/utils";

// AG Grid Core Styles
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

export interface FilterOption {
    field: string;
    label: string;
    icon?: ReactNode;
    options: { label: string; value: string }[];
}

export interface DataGridProps<T = any> {
    rowData: T[];
    columnDefs: ColDef<T>[];
    height?: number | string;
    className?: string;

    // Toolbar Controls
    searchPlaceholder?: string;
    filters?: FilterOption[];
    exportFileName?: string;
    actions?: ReactNode;

    // Grid Behaviors
    pageSize?: number;
    rowSelection?: "single" | "multiple";
    rowHeight?: number;
    headerHeight?: number;

    // Events
    onRowClick?: (data: T) => void;
    onSelectionChange?: (selectedRows: T[]) => void;
    onGridReady?: (api: GridApi) => void;
    gridOptions?: GridOptions;
}

export function DataGrid<T extends Record<string, any>>({
    rowData,
    columnDefs,
    height = 480,
    className,
    searchPlaceholder = "Search...",
    filters = [],
    exportFileName = "export_data.csv",
    actions,
    pageSize = 10,
    rowSelection = "multiple",
    rowHeight = 52,
    headerHeight = 44,
    onRowClick,
    onSelectionChange,
    onGridReady,
    gridOptions,
}: DataGridProps<T>) {
    const gridRef = useRef<AgGridReact>(null);
    const [gridApi, setGridApi] = useState<GridApi | null>(null);
    const [quickFilterText, setQuickFilterText] = useState("");
    const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRows, setTotalRows] = useState(rowData.length);

    // Theme Sync with Redux Store
    const mode = useAppearanceStore((state) => state.mode);
    const isDark =
        mode === "dark" ||
        (mode === "system" &&
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

    const handleGridReady = (params: GridReadyEvent) => {
        setGridApi(params.api);
        setTotalRows(params.api.getDisplayedRowCount());
        setTotalPages(params.api.paginationGetTotalPages() || 1);
        if (onGridReady) {
            onGridReady(params.api);
        }
    };

    const updatePaginationState = useCallback(() => {
        if (gridApi) {
            setCurrentPage(gridApi.paginationGetCurrentPage() + 1);
            setTotalPages(gridApi.paginationGetTotalPages() || 1);
            setTotalRows(gridApi.getDisplayedRowCount());
        }
    }, [gridApi]);

    // Handle Dropdown Filters via AG Grid Filter API
    const handleDropdownFilter = (field: string, value: string) => {
        setActiveFilters((prev) => ({ ...prev, [field]: value }));

        if (gridApi) {
            if (!value || value === "all") {
                gridApi.setColumnFilterModel(field, null).then(() => {
                    gridApi.onFilterChanged();
                    updatePaginationState();
                });
            } else {
                gridApi
                    .setColumnFilterModel(field, {
                        type: "equals",
                        filter: value,
                    })
                    .then(() => {
                        gridApi.onFilterChanged();
                        updatePaginationState();
                    });
            }
        }
    };

    // Export CSV
    const handleExportCSV = useCallback(() => {
        if (gridApi) {
            gridApi.exportDataAsCsv({
                fileName: exportFileName.endsWith(".csv")
                    ? exportFileName
                    : `${exportFileName}.csv`,
            });
        }
    }, [gridApi, exportFileName]);

    const handleSelectionChanged = useCallback(() => {
        if (gridApi && onSelectionChange) {
            const selected = gridApi.getSelectedRows();
            onSelectionChange(selected);
        }
    }, [gridApi, onSelectionChange]);

    useEffect(() => {
        if (gridApi) {
            updatePaginationState();
        }
    }, [rowData, gridApi, updatePaginationState]);

    return (
        <div className={cn("space-y-4 font-sans", className)}>
            {/* 1. FILTER & SEARCH TOOLBAR (Exact Screenshot Layout) */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search Input */}
                <div className="relative min-w-[240px] flex-1 max-w-xs">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        placeholder={searchPlaceholder}
                        value={quickFilterText}
                        onChange={(e) => {
                            setQuickFilterText(e.target.value);
                            setTimeout(updatePaginationState, 50);
                        }}
                        className="h-10 rounded-xl border-slate-200 bg-white dark:bg-card pl-10 text-xs shadow-2xs placeholder:text-slate-400"
                    />
                </div>

                {/* Dynamic Filter Dropdowns */}
                {filters.map((filter) => (
                    <div key={filter.field} className="relative">
                        <select
                            value={activeFilters[filter.field] || "all"}
                            onChange={(e) => handleDropdownFilter(filter.field, e.target.value)}
                            className="h-10 appearance-none rounded-xl border border-slate-200 bg-white dark:bg-card dark:border-border px-3.5 pr-8 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                        >
                            <option value="all">{filter.label}</option>
                            {filter.options.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    </div>
                ))}

                {actions}

                {/* Export Button */}
                <Button
                    variant="outline"
                    onClick={handleExportCSV}
                    className="ml-auto h-10 gap-1.5 rounded-xl border-slate-200 dark:border-border bg-white dark:bg-card px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs hover:bg-slate-50 cursor-pointer"
                >
                    <Download className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300" />
                    <span>Export</span>
                </Button>
            </div>

            {/* 2. AG GRID DATA TABLE CONTAINER */}
            <Card className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-border/80 bg-white dark:bg-card shadow-2xs">
                <div
                    className={isDark ? "ag-theme-quartz-dark" : "ag-theme-quartz"}
                    style={{ height, width: "100%" }}
                >
                    <AgGridReact
                        ref={gridRef}
                        rowData={rowData}
                        columnDefs={columnDefs}
                        quickFilterText={quickFilterText}
                        pagination={true}
                        paginationPageSize={pageSize}
                        suppressPaginationPanel={true} // Custom footer controls pagination
                        rowHeight={rowHeight}
                        headerHeight={headerHeight}
                        rowSelection={rowSelection}
                        animateRows={true}
                        onGridReady={handleGridReady}
                        onRowClicked={(e: RowClickedEvent) => onRowClick?.(e.data)}
                        onSelectionChanged={handleSelectionChanged}
                        onPaginationChanged={updatePaginationState}
                        gridOptions={gridOptions}
                    />
                </div>

                {/* 3. PAGINATION FOOTER (Exact Screenshot Layout) */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200/80 dark:border-border px-5 py-3.5 text-xs text-slate-500 dark:text-muted-foreground bg-white dark:bg-card">
                    <p>
                        Showing{" "}
                        <strong className="text-slate-800 dark:text-foreground">
                            {totalRows > 0 ? (currentPage - 1) * pageSize + 1 : 0}
                        </strong>{" "}
                        to{" "}
                        <strong className="text-slate-800 dark:text-foreground">
                            {Math.min(currentPage * pageSize, totalRows)}
                        </strong>{" "}
                        of{" "}
                        <strong className="text-slate-800 dark:text-foreground">
                            {totalRows}
                        </strong>{" "}
                        Records
                    </p>

                    <div className="flex items-center gap-1.5">
                        <Button
                            variant="outline"
                            size="icon"
                            disabled={currentPage === 1}
                            onClick={() => gridApi?.paginationGoToPreviousPage()}
                            className="h-8 w-8 rounded-lg border-slate-200 dark:border-border cursor-pointer disabled:opacity-40"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <Button
                                key={page}
                                size="sm"
                                variant={currentPage === page ? "default" : "outline"}
                                onClick={() => gridApi?.paginationGoToPage(page - 1)}
                                className={cn(
                                    "h-8 w-8 rounded-lg p-0 text-xs font-bold cursor-pointer",
                                    currentPage === page
                                        ? "bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs"
                                        : "border-slate-200 dark:border-border hover:bg-slate-50 text-slate-700 dark:text-slate-200"
                                )}
                            >
                                {page}
                            </Button>
                        ))}

                        <Button
                            variant="outline"
                            size="icon"
                            disabled={currentPage === totalPages || totalPages === 0}
                            onClick={() => gridApi?.paginationGoToNextPage()}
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
