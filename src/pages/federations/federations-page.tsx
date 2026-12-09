// src/pages/federations/federations-page.tsx
import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus, Edit2, Trash2, Trophy, Loader2, Globe, Eye } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable, type FilterConfig } from "@/components/shared/data-table/data-table";
import { AddFederationModal } from "@/features/federations/components/add-federation-modal";
import { ViewFederationModal } from "@/features/federations/components/view-federation-modal";
import { AddFederationFormValues } from "@/features/federations/federation-form.schema";
import {
  Federation,
  useFederations,
  useCreateFederation,
  useUpdateFederation,
  useDeleteFederation,
} from "@/features/federations";
import { useSports } from "@/features/sports";
import { useConfirm } from "@/hooks/use-confirm";

export default function FederationsPage() {
  const { confirm, ConfirmDialog } = useConfirm();

  // 1. TanStack Query API Hooks
  const { data: federationsData, isLoading: isLoadingFederations } = useFederations({ limit: 100 });
  const { data: sportsData } = useSports({ limit: 100 });

  const createFederationMutation = useCreateFederation();
  const updateFederationMutation = useUpdateFederation();
  const deleteFederationMutation = useDeleteFederation();

  // 2. Modals & Edit/View States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [federationToEdit, setFederationToEdit] = useState<Federation | null>(null);
  const [viewingFederationId, setViewingFederationId] = useState<string | null>(null);

  // 3. Normalized Federations List
  const federations: Federation[] = useMemo(() => {
    return federationsData?.federations || [];
  }, [federationsData]);

  // Available Sports mapping for sport names in table
  const sportsMap = useMemo(() => {
    const map = new Map<string, string>();
    (sportsData?.sports || []).forEach((s) => {
      map.set(s._id, s.name);
      if (s.id) map.set(s.id, s.name);
    });
    return map;
  }, [sportsData]);

  // 🔄 1. Live Status Toggle Handler (Direct Table Click)
  const handleToggleStatus = async (item: Federation) => {
    const id = item._id || item.id;
    if (!id) return;
    try {
      await updateFederationMutation.mutateAsync({
        id,
        data: { isActive: !item.isActive },
      });
      toast.success(`Federation "${item.name}" status updated to ${!item.isActive ? "Active" : "Inactive"}`);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to update status");
    }
  };

  // ➕ / ✏️ 2. Create or Update Federation Handler
  const handleSaveFederation = async (formValues: AddFederationFormValues, editId?: string) => {
    try {
      if (editId) {
        // ✏️ UPDATE FEDERATION (PATCH)
        await updateFederationMutation.mutateAsync({
          id: editId,
          data: {
            name: formValues.name,
            code: formValues.code.toUpperCase(),
            portalUrl: formValues.portalUrl || undefined,
            logo: formValues.logo || undefined,
            description: formValues.description,
            contactEmail: formValues.contactEmail,
            contactPhone: formValues.contactPhone,
            isActive: formValues.isActive,
          },
        });
        toast.success(`Federation "${formValues.name}" updated successfully!`);
      } else {
        // ➕ CREATE FEDERATION (POST)
        await createFederationMutation.mutateAsync({
          name: formValues.name,
          code: formValues.code.toUpperCase(),
          sportId: formValues.sportId,
          portalUrl: formValues.portalUrl || undefined,
          logo: formValues.logo || undefined,
          description: formValues.description,
          contactEmail: formValues.contactEmail,
          contactPhone: formValues.contactPhone,
          isActive: formValues.isActive,
          admin: {
            firstName: formValues.admin.firstName,
            lastName: formValues.admin.lastName,
            email: formValues.admin.email,
            password: formValues.admin.password || "FedPass123",
          },
        });
        toast.success(`Federation "${formValues.name}" created successfully!`);
      }
      setFederationToEdit(null);
      setIsAddModalOpen(false);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to save federation.");
    }
  };

  // 🗑️ 3. Delete Federation Handler (Using Reusable Confirm Dialog)
  const handleDeleteFederation = async (federation: Federation) => {
    const id = federation._id || federation.id;
    if (!id) return;

    const isConfirmed = await confirm({
      title: "Delete Federation",
      description: `Are you sure you want to delete "${federation.name}" (${federation.code})? This action cannot be undone.`,
      confirmText: "Delete Federation",
      cancelText: "Cancel",
      variant: "destructive",
    });

    if (!isConfirmed) return;

    try {
      await deleteFederationMutation.mutateAsync({ id, hard: false });
      toast.success(`Federation "${federation.name}" deleted successfully.`);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to delete federation.");
    }
  };

  // 4. TanStack Table Column Definitions
  const columns = useMemo<ColumnDef<Federation>[]>(
    () => [
      {
        accessorKey: "code",
        header: "ID / CODE",
        enableSorting: true,
        cell: ({ row }) => {
          const item = row.original;
          const displayId = item._id || item.id || "";
          return (
            <div className="flex flex-col whitespace-nowrap min-w-[85px]">
              <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                {item.code}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                #{displayId.length > 8 ? `${displayId.slice(-6)}` : displayId}
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: "name",
        header: "FEDERATION",
        enableSorting: true,
        cell: ({ row }) => {
          const { name, logo, description } = row.original;
          return (
            <div className="flex items-center gap-2.5 min-w-[200px]">
              {logo ? (
                <img
                  src={logo}
                  alt={name}
                  className="h-8 w-8 rounded-lg object-cover border border-slate-200 dark:border-border shrink-0 bg-white"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 font-bold text-xs shrink-0 border border-sky-200 dark:border-sky-800">
                  {name ? name.substring(0, 2).toUpperCase() : "FD"}
                </div>
              )}
              <div className="flex flex-col">
                <span className="font-semibold text-slate-900 dark:text-foreground text-[13px] line-clamp-1">
                  {name}
                </span>
                {description && (
                  <span className="text-[11px] text-slate-500 dark:text-muted-foreground line-clamp-1 max-w-[220px]">
                    {description}
                  </span>
                )}
              </div>
            </div>
          );
        },
      },
      {
        id: "sport",
        header: "SPORT",
        enableSorting: true,
        cell: ({ row }) => {
          const item = row.original;
          let sportName = "General";
          if (typeof item.sport === "object" && item.sport?.name) {
            sportName = item.sport.name;
          } else if (typeof item.sport === "string" && sportsMap.has(item.sport)) {
            sportName = sportsMap.get(item.sport)!;
          } else if (item.sportId && sportsMap.has(item.sportId)) {
            sportName = sportsMap.get(item.sportId)!;
          } else if (typeof item.sport === "string") {
            sportName = item.sport;
          }

          return (
            <span className="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              {sportName}
            </span>
          );
        },
      },
      {
        accessorKey: "admin",
        header: "ADMIN / HEAD",
        enableSorting: false,
        cell: ({ row }) => {
          const admin = row.original.admin;
          if (!admin?.firstName && !admin?.email) {
            return <span className="text-slate-400 text-xs">-</span>;
          }
          return (
            <div className="flex flex-col">
              <span className="font-medium text-slate-800 dark:text-slate-200 text-[13px]">
                {admin?.firstName} {admin?.lastName}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-muted-foreground">
                {admin?.email}
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: "contactEmail",
        header: "CONTACT INFO",
        enableSorting: true,
        cell: ({ row }) => (
          <div className="flex flex-col text-[12px]">
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {row.original.contactEmail || "-"}
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
              {row.original.contactPhone || "-"}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "portalUrl",
        header: "PORTAL",
        enableSorting: false,
        cell: ({ row }) => {
          const url = row.original.portalUrl;
          if (!url) return <span className="text-slate-400 text-xs">-</span>;
          return (
            <a
              href={url.startsWith("http") ? url : `https://${url}`}
              target="_blank"
              rel="noreferrer"
              className="text-[12px] font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
            >
              Visit Portal ↗
            </a>
          );
        },
      },
      {
        accessorKey: "createdAt",
        header: "CREATED DATE",
        enableSorting: true,
        cell: ({ row }) => {
          const date = row.original.createdAt;
          const formatted = date ? new Date(date).toLocaleDateString() : "-";
          return (
            <span className="text-slate-600 dark:text-slate-400 text-[12px] whitespace-nowrap">
              {formatted}
            </span>
          );
        },
      },
      {
        id: "status",
        accessorFn: (row) => (row.isActive ? "Active" : "Inactive"),
        header: () => <div className="text-center">STATUS</div>,
        enableSorting: true,
        filterFn: "equals",
        cell: ({ row }) => {
          const isActive = row.original.isActive;
          const isPending = updateFederationMutation.isPending;
          return (
            <div className="text-center">
              <button
                onClick={() => handleToggleStatus(row.original)}
                disabled={isPending}
                title="Click to toggle status"
                className="cursor-pointer transition-transform active:scale-95 disabled:opacity-50"
              >
                {isActive ? (
                  <span className="inline-block rounded-full bg-[#e6f9ed] hover:bg-[#dcfce7] px-2.5 py-0.5 text-[11px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                    Active
                  </span>
                ) : (
                  <span className="inline-block rounded-full bg-[#fde8e8] hover:bg-[#fee2e2] px-2.5 py-0.5 text-[11px] font-bold text-[#dc2626] border border-[#fecaca]">
                    Inactive
                  </span>
                )}
              </button>
            </div>
          );
        },
      },
      {
        id: "actions",
        header: () => <div className="text-right">ACTIONS</div>,
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1.5">
            {/* 👁️ View Federation Details Modal Button */}
            <button
              onClick={() => setViewingFederationId(row.original._id || row.original.id || null)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 dark:border-border dark:hover:bg-muted text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="View Federation Details"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>

            {/* ✏️ Edit Federation */}
            <button
              onClick={() => {
                setFederationToEdit(row.original);
                setIsAddModalOpen(true);
              }}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 dark:border-border dark:hover:bg-muted text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="Edit Federation"
            >
              <Edit2 className="h-3.5 w-3.5" />
            </button>

            {/* 🗑️ Delete Federation */}
            <button
              onClick={() => handleDeleteFederation(row.original)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-500 hover:border-rose-200 transition-colors cursor-pointer"
              title="Delete Federation"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    [sportsMap, updateFederationMutation.isPending]
  );

  // Dynamic Sports Filter Options
  const sportFilterOptions = useMemo(() => {
    return (sportsData?.sports || []).map((s) => ({
      label: s.name,
      value: s.name,
    }));
  }, [sportsData]);

  const filters: FilterConfig[] = [
    ...(sportFilterOptions.length > 0
      ? [
        {
          id: "sport",
          label: "All Sports",
          icon: <Trophy className="h-3.5 w-3.5" />,
          options: sportFilterOptions,
        },
      ]
      : []),
    {
      id: "status",
      label: "Status",
      icon: <Globe className="h-3.5 w-3.5" />,
      options: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* 1. Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-foreground font-heading tracking-tight">
            Manage Federation
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
            Efficiently manage federation information, monitor records, and keep organizational data up to date.
          </p>
        </div>

        <Button
          onClick={() => {
            setFederationToEdit(null);
            setIsAddModalOpen(true);
          }}
          className="h-10 rounded-xl gap-2 font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Federation</span>
        </Button>
      </div>

      {/* 2. Loading State or TanStack Reusable DataTable */}
      {isLoadingFederations ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-card rounded-2xl border border-slate-200 dark:border-border">
          <Loader2 className="h-8 w-8 animate-spin text-sky-600 mb-2" />
          <p className="text-xs text-slate-500 font-medium">Loading federations from server...</p>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={federations}
          filters={filters}
          searchPlaceholder="Search federation..."
          pageSize={10}
        />
      )}

      {/* 3. Add & Edit Federation Modal */}
      <AddFederationModal
        isOpen={isAddModalOpen}
        federationToEdit={federationToEdit}
        onClose={() => {
          setIsAddModalOpen(false);
          setFederationToEdit(null);
        }}
        onSubmitSuccess={handleSaveFederation}
      />

      {/* 4. 👁️ View Federation Details Modal */}
      <ViewFederationModal
        isOpen={!!viewingFederationId}
        federationId={viewingFederationId}
        onClose={() => setViewingFederationId(null)}
        onEdit={() => {
          const fed = federations.find(
            (f) => (f._id || f.id) === viewingFederationId
          );
          if (fed) {
            setFederationToEdit(fed);
            setIsAddModalOpen(true);
          }
        }}
      />

      {/* 5. Reusable Confirmation Dialog */}
      {ConfirmDialog}
    </div>
  );
}
