// src/features/state-units/components/sub-users-management-view.tsx
import { useState } from "react";
import {
  Building2,
  GraduationCap,
  School,
  Search,
  Plus,
  Trash2,
  Shield,
  KeyRound,
  Mail,
  Phone,
  User,
  Loader2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  useSubUnits,
  useDeleteSubUnit,
  type SubUnitItem,
  type SubUnitRoleType,
} from "../index";
import { CreateSubLoginModal } from "./create-sub-login-modal";
import { cn } from "@/lib/utils";

interface SubUsersManagementViewProps {
  stateName?: string;
  sport?: string;
}

export function SubUsersManagementView({
  stateName = "Karnataka",
  sport = "badminton",
}: SubUsersManagementViewProps) {
  const { data: subUnits = [], isLoading, refetch } = useSubUnits();
  const deleteMutation = useDeleteSubUnit();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | SubUnitRoleType>("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleDelete = async (unit: SubUnitItem) => {
    if (
      confirm(
        `Are you sure you want to revoke credentials and remove "${unit.name}"?`,
      )
    ) {
      try {
        await deleteMutation.mutateAsync({
          role: unit.role,
          id: unit.id || unit._id || "",
        });
        toast.success(`Removed ${unit.name} and revoked login`);
      } catch (err: any) {
        const msg =
          err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Failed to delete sub-unit";
        toast.error(msg);
      }
    }
  };

  const filtered = subUnits.filter((u) => {
    const matchesSearch =
      (u.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.district || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.contactPerson || "").toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const dsoCount = subUnits.filter((u) => u.role === "DSO").length;
  const clubCount = subUnits.filter((u) => u.role === "CLUB").length;
  const schoolCount = subUnits.filter((u) => u.role === "SCHOOL").length;

  return (
    <div className="space-y-6">
      {/* 1. KPI Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Total Sub-Units
              </p>
              <h3 className="text-xl font-extrabold text-foreground">
                {isLoading ? "..." : subUnits.length}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 font-bold">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                DSO (District Offices)
              </p>
              <h3 className="text-xl font-extrabold text-blue-600 dark:text-blue-400">
                {isLoading ? "..." : dsoCount}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 font-bold">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Clubs & Academies
              </p>
              <h3 className="text-xl font-extrabold text-purple-600 dark:text-purple-400">
                {isLoading ? "..." : clubCount}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 font-bold">
              <School className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Schools & Colleges
              </p>
              <h3 className="text-xl font-extrabold text-amber-600 dark:text-amber-400">
                {isLoading ? "..." : schoolCount}
              </h3>
            </div>
          </div>
        </Card>
      </div>

      {/* 2. Actions Bar: Search, Filters & Create Button */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[240px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by unit name, district, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 rounded-xl text-xs"
            />
          </div>

          {/* Role Filter Pills */}
          <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/60">
            {(
              [
                { key: "ALL", label: "All" },
                { key: "DSO", label: "DSO" },
                { key: "CLUB", label: "Clubs" },
                { key: "SCHOOL", label: "Schools" },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setRoleFilter(f.key)}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                  roleFilter === f.key
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="rounded-xl h-10 gap-2 font-bold shadow-xs shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Create New Sub-Login</span>
        </Button>
      </div>

      {/* 3. Sub-Logins Grid / Cards */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center rounded-3xl border-dashed">
          <KeyRound className="h-12 w-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-base font-bold text-foreground">
            No Sub-Units Found
          </h3>
          <p className="text-xs text-muted-foreground max-w-sm mt-1">
            No sub-units registered yet. Click &ldquo;Create New
            Sub-Login&rdquo; to issue portal access to a DSO, Club, or School.
          </p>
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            variant="outline"
            className="mt-4 rounded-xl gap-2 font-bold cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Sub-Login</span>
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((unit) => {
            const isDso = unit.role === "DSO";
            const isClub = unit.role === "CLUB";
            const isSchool = unit.role === "SCHOOL";

            return (
              <Card
                key={unit.id || unit._id}
                className="rounded-3xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {/* Top Role Badge & Status */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl font-bold text-base border",
                          isDso &&
                            "bg-blue-500/10 text-blue-600 border-blue-500/20",
                          isClub &&
                            "bg-purple-500/10 text-purple-600 border-purple-500/20",
                          isSchool &&
                            "bg-amber-500/10 text-amber-600 border-amber-500/20",
                        )}
                      >
                        {isDso ? "🏛️" : isClub ? "🏸" : "🏫"}
                      </span>
                      <div>
                        <span
                          className={cn(
                            "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md",
                            isDso &&
                              "bg-blue-500/15 text-blue-700 dark:text-blue-300",
                            isClub &&
                              "bg-purple-500/15 text-purple-700 dark:text-purple-300",
                            isSchool &&
                              "bg-amber-500/15 text-amber-700 dark:text-amber-300",
                          )}
                        >
                          {unit.role}
                        </span>
                        <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                          {unit.registrationNumber ||
                            unit.licenseNo ||
                            unit.affiliationNo ||
                            unit.id}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {unit.hasLogin && (
                        <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          LOGIN ACTIVE
                        </span>
                      )}
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(unit)}
                        disabled={deleteMutation.isPending}
                        className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg cursor-pointer"
                        title="Delete Sub-Unit & Credentials"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Unit Title */}
                  <div>
                    <h3 className="font-extrabold text-base text-foreground tracking-tight line-clamp-1">
                      {unit.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1 font-medium">
                      District:{" "}
                      <strong className="text-foreground">
                        {unit.district}
                      </strong>{" "}
                      {unit.state && `(${unit.state})`}
                    </p>
                  </div>

                  {/* Details Card */}
                  <div className="rounded-2xl border border-border/60 bg-muted/30 p-3 space-y-1.5 text-xs text-muted-foreground">
                    {unit.contactPerson && (
                      <div className="flex items-center gap-2">
                        <User className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate text-foreground font-medium">
                          {unit.contactPerson}
                        </span>
                      </div>
                    )}
                    {unit.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate text-foreground font-mono text-[11px]">
                          {unit.email}
                        </span>
                      </div>
                    )}
                    {unit.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate text-foreground font-medium">
                          {unit.phone}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <CreateSubLoginModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => refetch()}
        defaultState={stateName}
        defaultSport={sport}
      />
    </div>
  );
}

