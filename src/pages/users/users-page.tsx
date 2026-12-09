import { useState, useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
    Users,
    Search,
    Plus,
    Loader2,
    Building2,
    MapPin,
    Shield,
    Edit2,
    Trash2,
    Eye,
    CheckCircle2,
    Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/shared/data-table/data-table";
import {
    useUsers,
    useCreateUser,
    useUpdateUser,
    useDeleteUser,
    AddUserModal,
    ViewUserModal,
    type UserItem,
    type CreateUserFormValues,
} from "@/features/users";
import { useFederations } from "@/features/federations";
import { useStatesList } from "@/features/players";
import { useConfirm } from "@/hooks/use-confirm";
import { toast } from "sonner";

export default function UsersPage() {
    const { confirm, ConfirmDialog } = useConfirm();

    // Filters State
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState<string>("ALL");
    const [statusFilter, setStatusFilter] = useState<string>("ALL");

    // Modals
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<UserItem | null>(null);
    const [viewingUser, setViewingUser] = useState<UserItem | null>(null);

    // TanStack Queries & Mutations
    const { data: usersData, isLoading } = useUsers({ limit: 100 });
    const { data: federationsData } = useFederations({ limit: 100 });
    const { data: statesList = [] } = useStatesList();

    const createUserMutation = useCreateUser();
    const updateUserMutation = useUpdateUser();
    const deleteUserMutation = useDeleteUser();

    const rawUsers = usersData?.users || [];
    const federations = federationsData?.federations || [];

    // Federations & States Lookup Maps
    const fedMap = useMemo(() => {
        const map = new Map<string, string>();
        federations.forEach((f) => map.set(f._id || f.id || "", f.name));
        return map;
    }, [federations]);

    const stateMap = useMemo(() => {
        const map = new Map<string, string>();
        (statesList as any[]).forEach((s) => map.set(s._id || s.id || "", s.name));
        return map;
    }, [statesList]);

    // Client filtering
    const filteredUsers = useMemo(() => {
        return rawUsers.filter((u) => {
            const name = `${u.firstName || ""} ${u.lastName || ""}`.toLowerCase();
            const email = (u.email || "").toLowerCase();
            const phone = (u.phone || "").toLowerCase();
            const query = search.toLowerCase();

            const matchesSearch = name.includes(query) || email.includes(query) || phone.includes(query);
            const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
            const matchesStatus = statusFilter === "ALL" || u.status === statusFilter;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [rawUsers, search, roleFilter, statusFilter]);

    // Save (Create or Edit)
    const handleSaveUser = async (form: CreateUserFormValues, id?: string) => {
        try {
            if (id) {
                await updateUserMutation.mutateAsync({
                    id,
                    data: {
                        firstName: form.firstName,
                        lastName: form.lastName,
                        phone: form.phone,
                        status: form.status,
                        role: form.role,
                        federationId: form.federationId || undefined,
                        stateId: form.stateId || undefined,
                    },
                });
                toast.success(`User "${form.firstName} ${form.lastName}" updated successfully!`);
            } else {
                await createUserMutation.mutateAsync({
                    email: form.email,
                    password: form.password,
                    role: form.role,
                    firstName: form.firstName,
                    lastName: form.lastName,
                    phone: form.phone,
                    status: form.status,
                    federationId: form.federationId || undefined,
                    stateId: form.stateId || undefined,
                });
                toast.success(`User "${form.firstName} ${form.lastName}" created successfully!`);
            }
            setUserToEdit(null);
            setIsAddModalOpen(false);
        } catch (err: any) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to save user.");
        }
    };

    // Toggle User Status
    const handleToggleStatus = async (user: UserItem) => {
        const id = user._id || user.id;
        if (!id) return;
        const newStatus = user.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";

        try {
            await updateUserMutation.mutateAsync({
                id,
                data: { status: newStatus },
            });
            toast.success(`User status changed to ${newStatus}`);
        } catch (err: any) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to toggle status.");
        }
    };

    // Delete User
    const handleDeleteUser = async (user: UserItem) => {
        const id = user._id || user.id;
        if (!id) return;

        const isConfirmed = await confirm({
            title: "Delete Platform User",
            description: `Are you sure you want to permanently delete user account "${user.email}"?`,
            confirmText: "Delete User",
            cancelText: "Cancel",
            variant: "destructive",
        });

        if (!isConfirmed) return;

        try {
            await deleteUserMutation.mutateAsync(id);
            toast.success(`User "${user.email}" deleted successfully.`);
        } catch (err: any) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to delete user.");
        }
    };

    // Role Badge Helper
    const renderRoleBadge = (role: UserItem["role"]) => {
        switch (role) {
            case "ADMIN":
                return (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-purple-50 text-purple-700 border-purple-200">
                        👑 Super Admin
                    </span>
                );
            case "FEDERATION":
                return (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-blue-50 text-blue-700 border-blue-200">
                        🏢 Federation
                    </span>
                );
            case "STATE":
                return (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200">
                        🏛️ State Unit
                    </span>
                );
            default:
                return (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-cyan-50 text-cyan-700 border-cyan-200">
                        🏃 Player
                    </span>
                );
        }
    };

    // Columns definition
    const columns = useMemo<ColumnDef<UserItem>[]>(
        () => [
            {
                accessorKey: "firstName",
                header: "USER & EMAIL",
                enableSorting: true,
                cell: ({ row }) => {
                    const u = row.original;
                    const initials = (u.firstName?.[0] || "U") + (u.lastName?.[0] || "");
                    return (
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-xs shrink-0">
                                {initials}
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-slate-900 dark:text-foreground text-xs">
                                    {u.firstName} {u.lastName}
                                </span>
                                <span className="text-[11px] text-slate-400 font-mono">
                                    {u.email}
                                </span>
                            </div>
                        </div>
                    );
                },
            },
            {
                accessorKey: "role",
                header: "ROLE",
                enableSorting: true,
                cell: ({ row }) => renderRoleBadge(row.original.role),
            },
            {
                id: "scope",
                header: "ASSIGNED SCOPE / AFFILIATION",
                cell: ({ row }) => {
                    const u = row.original;
                    if (u.role === "FEDERATION") {
                        const fedId = typeof u.federationId === "object" ? u.federationId._id : u.federationId || "";
                        const name = fedMap.get(fedId) || (typeof u.federationId === "object" ? u.federationId.name : "Federation Account");
                        return (
                            <span className="text-xs font-semibold text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                                <Building2 className="h-3.5 w-3.5 shrink-0" />
                                <span className="truncate max-w-[200px]">{name}</span>
                            </span>
                        );
                    }
                    if (u.role === "STATE") {
                        const stId = typeof u.stateId === "object" ? u.stateId._id : u.stateId || "";
                        const name = stateMap.get(stId) || (typeof u.stateId === "object" ? u.stateId.name : "State Chapter");
                        return (
                            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 shrink-0" />
                                <span className="truncate max-w-[200px]">{name}</span>
                            </span>
                        );
                    }
                    return <span className="text-xs text-slate-400 font-medium">Platform Wide</span>;
                },
            },
            {
                accessorKey: "phone",
                header: "PHONE",
                cell: ({ row }) => (
                    <span className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                        {row.original.phone || "—"}
                    </span>
                ),
            },
            {
                id: "status",
                accessorFn: (row) => row.status,
                header: () => <div className="text-center">STATUS</div>,
                enableSorting: true,
                cell: ({ row }) => {
                    const isActive = row.original.status === "ACTIVE";
                    return (
                        <div className="text-center">
                            <button
                                onClick={() => handleToggleStatus(row.original)}
                                className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold border transition-colors cursor-pointer ${isActive
                                    ? "bg-[#e6f9ed] text-[#16a34a] border-[#bbf7d0] hover:bg-emerald-100"
                                    : "bg-[#fde8e8] text-[#dc2626] border-[#fecaca] hover:bg-rose-100"
                                    }`}
                                title="Click to toggle status"
                            >
                                {isActive ? "● Active" : "● Inactive"}
                            </button>
                        </div>
                    );
                },
            },
            {
                id: "actions",
                header: () => <div className="text-right">ACTIONS</div>,
                cell: ({ row }) => (
                    <div className="flex items-center justify-end gap-1.5">
                        <button
                            onClick={() => setViewingUser(row.original)}
                            className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                            title="View User Details"
                        >
                            <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                            onClick={() => {
                                setUserToEdit(row.original);
                                setIsAddModalOpen(true);
                            }}
                            className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                            title="Edit User"
                        >
                            <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                            onClick={() => handleDeleteUser(row.original)}
                            className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-500 hover:border-rose-200 flex items-center justify-center transition-colors cursor-pointer"
                            title="Delete User"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                        </button>
                    </div>
                ),
            },
        ],
        [fedMap, stateMap]
    );

    // KPI calculations
    const totalCount = rawUsers.length;
    const fedCount = rawUsers.filter((u) => u.role === "FEDERATION").length;
    const stateCount = rawUsers.filter((u) => u.role === "STATE").length;
    const adminCount = rawUsers.filter((u) => u.role === "ADMIN").length;

    return (
        <div className="space-y-5 font-sans">
            {/* 1. Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-foreground font-heading tracking-tight flex items-center gap-2.5">
                        <Users className="h-7 w-7 text-[#0284c7]" />
                        <span>Platform Users & Access Control</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
                        Manage official federation logins, state units credentials, and platform administrators.
                    </p>
                </div>

                <Button
                    onClick={() => {
                        setUserToEdit(null);
                        setIsAddModalOpen(true);
                    }}
                    className="h-10 rounded-xl gap-2 font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs shrink-0 cursor-pointer"
                >
                    <Plus className="h-4 w-4" />
                    <span>Create User</span>
                </Button>
            </div>

            {/* 2. Top KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-muted text-slate-700 dark:text-slate-300 flex items-center justify-center">
                        <Users className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Total Users</p>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-foreground">{totalCount}</h3>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                        <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Fed Officials</p>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-foreground">{fedCount}</h3>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                        <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">State Units</p>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-foreground">{stateCount}</h3>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                        <Shield className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Super Admins</p>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-foreground">{adminCount}</h3>
                    </div>
                </div>
            </div>

            {/* 3. Filters Bar */}
            <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="relative flex-1 w-full sm:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search users by name, email or phone..."
                        className="pl-9 h-9 text-xs rounded-xl"
                    />
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    {/* Role Filter */}
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="h-9 px-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                    >
                        <option value="ALL">All Roles</option>
                        <option value="FEDERATION">Federation Officials</option>
                        <option value="STATE">State Units</option>
                        <option value="ADMIN">Super Admins</option>
                        <option value="PLAYER">Players</option>
                    </select>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="h-9 px-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                    >
                        <option value="ALL">All Status</option>
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                    </select>
                </div>
            </div>

            {/* 4. DataTable */}
            {isLoading ? (
                <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:bg-card">
                    <Loader2 className="h-8 w-8 animate-spin text-[#0284c7]" />
                </div>
            ) : (
                <DataTable
                    columns={columns}
                    data={filteredUsers}
                    searchPlaceholder="Search users..."
                    pageSize={10}
                />
            )}

            {/* 5. Modals */}
            <AddUserModal
                isOpen={isAddModalOpen}
                userToEdit={userToEdit}
                onClose={() => {
                    setIsAddModalOpen(false);
                    setUserToEdit(null);
                }}
                onSubmitSuccess={handleSaveUser}
            />

            <ViewUserModal
                user={viewingUser}
                onClose={() => setViewingUser(null)}
                onEdit={(u) => {
                    setUserToEdit(u);
                    setIsAddModalOpen(true);
                }}
            />

            {ConfirmDialog}
        </div>
    );
}
