import { useState, useMemo, type ReactNode } from "react";
import {
    ChevronRight,
    ChevronDown,
    Search,
    Download,
    Building2,
    Users,
    Trophy,
    MapPin,
    Mail,
    Phone,
    ShieldCheck,
    Plus,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface FederationMasterItem {
    id: string;
    name: string;
    sport: string;
    shortCode: string;
    badgeEmoji: string;
    description: string;
    president: string;
    email: string;
    phone: string;
    statesCount: number;
    clubsCount: number;
    athletesCount: number;
    tournamentsCount: number;
    status: "Active" | "Pending" | "Inactive";
    stateAssociations?: {
        name: string;
        state: string;
        clubs: number;
        athletes: number;
    }[];
}

interface MasterDetailGridProps {
    data: FederationMasterItem[];
    searchPlaceholder?: string;
    onAdd?: () => void;
    onExport?: () => void;
}

export function MasterDetailGrid({
    data,
    searchPlaceholder = "Search federations, sports, or states...",
    onAdd,
    onExport,
}: MasterDetailGridProps) {
    const [search, setSearch] = useState("");
    const [selectedSport, setSelectedSport] = useState("all");
    const [expandedRowId, setExpandedRowId] = useState<string | null>(data[0]?.id || null);

    // Toggle Row Expansion
    const toggleRow = (id: string) => {
        setExpandedRowId((prev) => (prev === id ? null : id));
    };

    // Filter Data
    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchSearch =
                search === "" ||
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.sport.toLowerCase().includes(search.toLowerCase()) ||
                item.shortCode.toLowerCase().includes(search.toLowerCase());

            const matchSport = selectedSport === "all" || item.sport === selectedSport;
            return matchSearch && matchSport;
        });
    }, [data, search, selectedSport]);

    return (
        <div className="space-y-4 font-sans">
            {/* 1. TOP TOOLBAR */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        placeholder={searchPlaceholder}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-10 rounded-xl border-slate-200 bg-white dark:bg-card pl-10 text-xs shadow-2xs"
                    />
                </div>

                <div className="flex items-center gap-2">
                    {onExport && (
                        <Button
                            variant="outline"
                            onClick={onExport}
                            className="h-10 gap-1.5 rounded-xl border-slate-200 dark:border-border text-xs font-semibold"
                        >
                            <Download className="h-3.5 w-3.5" />
                            <span>Export</span>
                        </Button>
                    )}

                    {onAdd && (
                        <Button
                            onClick={onAdd}
                            className="h-10 gap-1.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold shadow-xs cursor-pointer"
                        >
                            <Plus className="h-4 w-4" />
                            <span>Add Federation</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* 2. MASTER-DETAIL TABLE CONTAINER */}
            <Card className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-border/80 bg-white dark:bg-card shadow-2xs">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        {/* Master Header */}
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-border bg-slate-100/80 dark:bg-muted/40 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                <th className="w-10 px-4 py-3.5 text-center">#</th>
                                <th className="px-4 py-3.5 font-extrabold">FEDERATION NAME</th>
                                <th className="px-4 py-3.5">SPORT</th>
                                <th className="px-4 py-3.5">CODE</th>
                                <th className="px-4 py-3.5">PRESIDENT</th>
                                <th className="px-4 py-3.5">UNITS</th>
                                <th className="px-4 py-3.5">ATHLETES</th>
                                <th className="px-4 py-3.5">STATUS</th>
                            </tr>
                        </thead>

                        {/* Master Rows with Nested Detail Expansion */}
                        <tbody className="divide-y divide-slate-100 dark:divide-border/60">
                            {filteredData.map((row) => {
                                const isExpanded = expandedRowId === row.id;

                                return (
                                    <tr key={row.id} className="group">
                                        <td colSpan={8} className="p-0">
                                            {/* Master Row Bar */}
                                            <div
                                                onClick={() => toggleRow(row.id)}
                                                className={cn(
                                                    "flex items-center justify-between px-4 py-3.5 cursor-pointer transition-colors select-none",
                                                    isExpanded
                                                        ? "bg-blue-50/60 dark:bg-blue-950/20"
                                                        : "hover:bg-slate-50/80 dark:hover:bg-muted/30"
                                                )}
                                            >
                                                <div className="grid grid-cols-12 items-center w-full gap-2 text-xs">
                                                    {/* 1. Expand Icon */}
                                                    <div className="col-span-1 flex items-center justify-center">
                                                        <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xs text-slate-600 transition-transform">
                                                            {isExpanded ? (
                                                                <ChevronDown className="h-3.5 w-3.5 text-primary" />
                                                            ) : (
                                                                <ChevronRight className="h-3.5 w-3.5" />
                                                            )}
                                                        </span>
                                                    </div>

                                                    {/* 2. Federation Name */}
                                                    <div className="col-span-4 flex items-center gap-2.5 min-w-0 pr-2">
                                                        <span className="text-xl shrink-0">{row.badgeEmoji}</span>
                                                        <div className="min-w-0">
                                                            <p className="font-bold text-xs text-slate-900 dark:text-foreground truncate">
                                                                {row.name}
                                                            </p>
                                                            <p className="text-[10px] text-slate-500 truncate">
                                                                {row.description}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* 3. Sport */}
                                                    <div className="col-span-1 font-semibold capitalize text-slate-700 dark:text-slate-300">
                                                        {row.sport}
                                                    </div>

                                                    {/* 4. Code */}
                                                    <div className="col-span-1">
                                                        <span className="rounded-md bg-slate-100 dark:bg-muted px-2 py-0.5 text-[10px] font-bold uppercase text-slate-700 dark:text-slate-300">
                                                            {row.shortCode}
                                                        </span>
                                                    </div>

                                                    {/* 5. President */}
                                                    <div className="col-span-2 text-slate-700 dark:text-slate-300 truncate">
                                                        {row.president}
                                                    </div>

                                                    {/* 6. States & Clubs */}
                                                    <div className="col-span-1 font-semibold text-slate-700 dark:text-slate-300">
                                                        {row.statesCount} States
                                                    </div>

                                                    {/* 7. Athletes */}
                                                    <div className="col-span-1 font-bold text-emerald-600 dark:text-emerald-400">
                                                        {row.athletesCount.toLocaleString()}
                                                    </div>

                                                    {/* 8. Status */}
                                                    <div className="col-span-1 text-right">
                                                        <span className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                                                            {row.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 3. NESTED DETAIL VIEW (Expanded Drawer) */}
                                            {isExpanded && (
                                                <div className="border-t border-b border-slate-200 dark:border-border/80 bg-slate-50/80 dark:bg-slate-900/50 p-5 pl-14 animate-in slide-in-from-top-1 duration-200">
                                                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-sm space-y-4">

                                                        {/* Detail Header Summary */}
                                                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-border pb-4">
                                                            <div>
                                                                <h4 className="font-extrabold text-sm text-slate-900 dark:text-foreground flex items-center gap-2">
                                                                    <Building2 className="h-4 w-4 text-primary" />
                                                                    <span>{row.name} Details</span>
                                                                </h4>
                                                                <p className="text-xs text-slate-500 mt-0.5">
                                                                    Official national council records, state chapters, and live tournament sanctions.
                                                                </p>
                                                            </div>

                                                            <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
                                                                <span className="flex items-center gap-1.5">
                                                                    <Mail className="h-3.5 w-3.5 text-primary" />
                                                                    <span>{row.email}</span>
                                                                </span>
                                                                <span className="flex items-center gap-1.5">
                                                                    <Phone className="h-3.5 w-3.5 text-primary" />
                                                                    <span>{row.phone}</span>
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Detail Quick Stats 4 Grid */}
                                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                                            <div className="rounded-xl bg-slate-50 dark:bg-muted/40 p-3 border border-slate-100 dark:border-border">
                                                                <p className="text-[10px] uppercase font-bold text-slate-400">Affiliated States</p>
                                                                <p className="text-base font-extrabold text-slate-900 dark:text-foreground mt-0.5">
                                                                    {row.statesCount} States
                                                                </p>
                                                            </div>

                                                            <div className="rounded-xl bg-slate-50 dark:bg-muted/40 p-3 border border-slate-100 dark:border-border">
                                                                <p className="text-[10px] uppercase font-bold text-slate-400">Registered Clubs</p>
                                                                <p className="text-base font-extrabold text-slate-900 dark:text-foreground mt-0.5">
                                                                    {row.clubsCount} Academies
                                                                </p>
                                                            </div>

                                                            <div className="rounded-xl bg-slate-50 dark:bg-muted/40 p-3 border border-slate-100 dark:border-border">
                                                                <p className="text-[10px] uppercase font-bold text-slate-400">Total Players</p>
                                                                <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                                                                    {row.athletesCount.toLocaleString()}
                                                                </p>
                                                            </div>

                                                            <div className="rounded-xl bg-slate-50 dark:bg-muted/40 p-3 border border-slate-100 dark:border-border">
                                                                <p className="text-[10px] uppercase font-bold text-slate-400">Championships</p>
                                                                <p className="text-base font-extrabold text-amber-500 mt-0.5">
                                                                    🏆 {row.tournamentsCount} Events
                                                                </p>
                                                            </div>
                                                        </div>

                                                        {/* Nested Sub-Table: Affiliated State Associations */}
                                                        <div>
                                                            <p className="text-xs font-bold text-slate-800 dark:text-foreground mb-2 flex items-center gap-1.5">
                                                                <MapPin className="h-3.5 w-3.5 text-primary" />
                                                                <span>Affiliated State Associations</span>
                                                            </p>
                                                            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-border">
                                                                <table className="w-full text-left text-xs">
                                                                    <thead className="bg-slate-50 dark:bg-muted/40 text-[10px] font-bold uppercase text-slate-500">
                                                                        <tr>
                                                                            <th className="px-3 py-2">State Chapter</th>
                                                                            <th className="px-3 py-2">Region</th>
                                                                            <th className="px-3 py-2">Clubs</th>
                                                                            <th className="px-3 py-2">Athletes</th>
                                                                            <th className="px-3 py-2 text-right">Status</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody className="divide-y divide-slate-100 dark:divide-border/60">
                                                                        {row.stateAssociations && row.stateAssociations.length > 0 ? (
                                                                            row.stateAssociations.map((st, i) => (
                                                                                <tr key={i} className="hover:bg-slate-50/50">
                                                                                    <td className="px-3 py-2 font-semibold text-slate-900 dark:text-foreground">
                                                                                        {st.name}
                                                                                    </td>
                                                                                    <td className="px-3 py-2 text-slate-500">{st.state}</td>
                                                                                    <td className="px-3 py-2 font-medium">{st.clubs} Clubs</td>
                                                                                    <td className="px-3 py-2 font-bold text-emerald-600">
                                                                                        {st.athletes.toLocaleString()}
                                                                                    </td>
                                                                                    <td className="px-3 py-2 text-right">
                                                                                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                                                                                            <ShieldCheck className="h-3 w-3" />
                                                                                            Compliant
                                                                                        </span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))
                                                                        ) : (
                                                                            <tr>
                                                                                <td colSpan={5} className="px-3 py-4 text-center text-slate-400">
                                                                                    All {row.statesCount} state units actively synchronized.
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
