// src/pages/coaches/coaches-page.tsx
import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Award,
  Users,
  Plus,
  Eye,
  CheckCircle2,
  Lock,
  Building2,
  MapPin,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  type FilterConfig,
} from "@/components/shared/data-table/data-table";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useStatesList } from "@/features/players";
import {
  AddCoachModal,
  ViewCoachModal,
  type CoachItem,
} from "@/features/coaches";
import { cn } from "@/lib/utils";

const INITIAL_COACHES: CoachItem[] = [
  {
    _id: "c-1",
    sport: "ARCHERY",
    firstName: "Sanjeeva",
    lastName: "Singh",
    email: "sanjeeva.singh@archeryfed.in",
    phone: "+91 98112 00101",
    gender: "MALE",
    dob: "1965-04-12",
    licenseNumber: "ARC-COACH-2026-001",
    certificationLevel: "WORLD_ARCHERY_L3",
    primaryDiscipline: "RECURVE",
    experienceYears: 28,
    state: "Jharkhand",
    assignedAcademy: "National Center of Excellence (NCOE)",
    role: "NATIONAL_HEAD_COACH",
    aadhaarNumber: "892345671001",
    achievements:
      "Dronacharya & Arjuna Awardee. Chief Coach for Indian Olympic Squad 2024.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-01-10T10:00:00.000Z",
  },
  {
    _id: "c-2",
    sport: "ARCHERY",
    firstName: "Limba",
    lastName: "Ram",
    email: "limba.ram@archeryfed.in",
    phone: "+91 98290 00202",
    gender: "MALE",
    dob: "1972-01-30",
    licenseNumber: "ARC-COACH-2026-002",
    certificationLevel: "NIS_CERTIFIED",
    primaryDiscipline: "RECURVE",
    experienceYears: 25,
    state: "Rajasthan",
    assignedAcademy: "Rajasthan State Sports Council Academy",
    role: "STATE_HEAD_COACH",
    aadhaarNumber: "892345671002",
    achievements:
      "Padma Shri & 3-time Olympian. Pioneer of Indian Target Archery coaching.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-01-12T10:00:00.000Z",
  },
  {
    _id: "c-3",
    sport: "ARCHERY",
    firstName: "Poornima",
    lastName: "Mahato",
    email: "poornima.mahato@archeryfed.in",
    phone: "+91 98351 00303",
    gender: "FEMALE",
    dob: "1976-08-15",
    licenseNumber: "ARC-COACH-2026-003",
    certificationLevel: "WORLD_ARCHERY_L3",
    primaryDiscipline: "RECURVE",
    experienceYears: 22,
    state: "Jharkhand",
    assignedAcademy: "Tata Archery Academy, Jamshedpur",
    role: "NATIONAL_HEAD_COACH",
    aadhaarNumber: "892345671003",
    achievements:
      "Dronacharya Awardee. Mentor and coach to Deepika Kumari and national squad.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-01-15T10:00:00.000Z",
  },
  {
    _id: "c-4",
    sport: "ARCHERY",
    firstName: "Dharmendra",
    lastName: "Tiwari",
    email: "dharmendra.tiwari@archeryfed.in",
    phone: "+91 94311 00404",
    gender: "MALE",
    dob: "1970-11-20",
    licenseNumber: "ARC-COACH-2026-004",
    certificationLevel: "NIS_CERTIFIED",
    primaryDiscipline: "MULTI_DISCIPLINE",
    experienceYears: 20,
    state: "Andhra Pradesh",
    assignedAcademy: "Volga Archery Academy, Vijayawada",
    role: "STATE_HEAD_COACH",
    aadhaarNumber: "892345671004",
    achievements:
      "Dronacharya Awardee. Trained Dhiraj Bommadevara and Asian Games gold medalists.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-01-20T10:00:00.000Z",
  },
  {
    _id: "c-5",
    sport: "ARCHERY",
    firstName: "Kuldeep",
    lastName: "Kumar Vedwan",
    email: "kuldeep.vedwan@archeryfed.in",
    phone: "+91 98230 00505",
    gender: "MALE",
    dob: "1982-06-10",
    licenseNumber: "ARC-COACH-2026-005",
    certificationLevel: "WORLD_ARCHERY_L2",
    primaryDiscipline: "COMPOUND",
    experienceYears: 14,
    state: "Maharashtra",
    assignedAcademy: "Pune Archery High Performance Center",
    role: "ACADEMY_HEAD_COACH",
    aadhaarNumber: "892345671005",
    achievements:
      "National Compound Coach. Trained Prathamesh Jawkar and World Cup medalist archers.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-02-01T10:00:00.000Z",
  },
  {
    _id: "c-6",
    sport: "ARCHERY",
    firstName: "Jiwanjot",
    lastName: "Singh Teja",
    email: "jiwanjot.teja@archeryfed.in",
    phone: "+91 98140 00606",
    gender: "MALE",
    dob: "1980-03-25",
    licenseNumber: "ARC-COACH-2026-006",
    certificationLevel: "NIS_CERTIFIED",
    primaryDiscipline: "COMPOUND",
    experienceYears: 16,
    state: "Punjab",
    assignedAcademy: "Punjabi University Archery Center, Patiala",
    role: "NATIONAL_ASST_COACH",
    aadhaarNumber: "892345671006",
    achievements:
      "Dronacharya Awardee. Produced multiple World University and Asian Games medalists.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-02-10T10:00:00.000Z",
  },
  {
    _id: "c-7",
    sport: "ARCHERY",
    firstName: "Richpal",
    lastName: "Choudhary",
    email: "richpal.coach@archeryfed.in",
    phone: "+91 94140 00707",
    gender: "MALE",
    dob: "1984-09-18",
    licenseNumber: "ARC-COACH-2026-007",
    certificationLevel: "STATE_GRADE_B",
    primaryDiscipline: "INDIAN_ROUND",
    experienceYears: 12,
    state: "Rajasthan",
    assignedAcademy: "Dronacharya Archery Academy, Jaipur",
    role: "ACADEMY_HEAD_COACH",
    aadhaarNumber: "892345671007",
    achievements:
      "Grassroots scout for traditional Indian Round bamboo division & junior talent.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-02-15T10:00:00.000Z",
  },
  {
    _id: "c-8",
    sport: "ARCHERY",
    firstName: "Surinder",
    lastName: "Singh Randhawa",
    email: "surinder.randhawa@archeryfed.in",
    phone: "+91 98960 00808",
    gender: "MALE",
    dob: "1978-12-05",
    licenseNumber: "ARC-COACH-2026-008",
    certificationLevel: "NIS_CERTIFIED",
    primaryDiscipline: "RECURVE",
    experienceYears: 18,
    state: "Haryana",
    assignedAcademy: "Haryana Sports Authority Academy, Rohtak",
    role: "STATE_HEAD_COACH",
    aadhaarNumber: "892345671008",
    achievements:
      "Senior NIS Master Coach. State team selector and pre-national camp director.",
    licenseExpiryDate: "2028-12-31",
    status: "ACTIVE",
    createdAt: "2026-02-20T10:00:00.000Z",
  },
];

export default function CoachesPage() {
  const user = useAuthStore((state) => state.user);
  const { data: statesList = [] } = useStatesList();

  const isSuperAdmin = user?.role === "SUPER_ADMIN";
  const isFederationAdmin = user?.role === "FEDERATION_ADMIN";
  const isStateAdmin = user?.role === "STATE_ADMIN";

  // Only Federation Admin has creation & management rights; Super Admin & others have View-Only rights
  const canAddCoach = isFederationAdmin;
  const canViewAll = isSuperAdmin || isFederationAdmin;
  const userState = user?.state || "Karnataka";

  const [coaches, setCoaches] = useState<CoachItem[]>(INITIAL_COACHES);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCoachForView, setSelectedCoachForView] =
    useState<CoachItem | null>(null);

  const handleAddCoach = (newCoach: CoachItem) => {
    setCoaches((prev) => [newCoach, ...prev]);
  };

  const handleToggleStatus = (coachId: string) => {
    if (!canAddCoach) return;
    setCoaches((prev) =>
      prev.map((c) => {
        if (c._id === coachId || c.id === coachId) {
          const newStatus = c.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
          toast.info(`Coach license status updated to ${newStatus}`);
          return { ...c, status: newStatus };
        }
        return c;
      }),
    );
  };

  // State-scoped data if state admin
  const scopedCoaches = useMemo(() => {
    if (canViewAll) return coaches;
    return coaches.filter(
      (c) =>
        c.state.toLowerCase().includes(userState.toLowerCase()) ||
        userState.toLowerCase().includes(c.state.toLowerCase()),
    );
  }, [coaches, canViewAll, userState]);

  const activeCoachesCount = useMemo(() => {
    return scopedCoaches.filter((c) => c.status === "ACTIVE").length;
  }, [scopedCoaches]);

  const distinctStatesCount = useMemo(() => {
    return new Set(scopedCoaches.map((c) => c.state)).size;
  }, [scopedCoaches]);

  // Level Badge Helper (Universal for all sports)
  const getLevelBadge = (level: string) => {
    const formatted = level.replace(/_/g, " ");
    if (
      level.includes("NIS") ||
      level.includes("PRO") ||
      level.includes("L3") ||
      level.includes("A")
    ) {
      return {
        label: formatted,
        bg: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30",
      };
    }
    if (level.includes("L2") || level.includes("B")) {
      return {
        label: formatted,
        bg: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
      };
    }
    if (level.includes("L1") || level.includes("C") || level.includes("D")) {
      return {
        label: formatted,
        bg: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border-cyan-500/30",
      };
    }
    return {
      label: formatted,
      bg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
    };
  };

  // DataTable Column Definitions
  const coachColumns = useMemo<ColumnDef<CoachItem>[]>(
    () => [
      {
        accessorKey: "name",
        header: "COACH",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <div className="flex items-center gap-2.5 min-w-[200px]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950/50 text-[#0284c7] font-medium text-xs shrink-0">
                {c.firstName.charAt(0)}
                {c.lastName.charAt(0)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-medium text-slate-900 dark:text-foreground truncate text-xs">
                  {c.firstName} {c.lastName}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-muted-foreground truncate">
                  {c.email}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "sport",
        header: "SPORT",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <span className="rounded-lg bg-slate-100 dark:bg-muted px-2 py-0.5 text-[10px] font-normal text-slate-700 dark:text-slate-300">
              {c.sport || "ARCHERY"}
            </span>
          );
        },
      },
      {
        accessorKey: "licenseNumber",
        header: "LICENSE NO",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <span className="font-mono text-xs font-normal text-slate-700 dark:text-slate-300">
              {c.licenseNumber}
            </span>
          );
        },
      },
      {
        accessorKey: "certificationLevel",
        header: "ACCREDITATION",
        cell: ({ row }) => {
          const c = row.original;
          const badge = getLevelBadge(c.certificationLevel);
          return (
            <span
              className={cn(
                "rounded-lg px-2.5 py-0.5 text-[10px] font-normal border uppercase tracking-wider inline-block",
                badge.bg,
              )}
            >
              {badge.label}
            </span>
          );
        },
      },
      {
        accessorKey: "primaryDiscipline",
        header: "DISCIPLINE",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <span className="text-xs font-normal text-slate-700 dark:text-slate-300">
              {c.primaryDiscipline.replace(/_/g, " ")}
            </span>
          );
        },
      },
      {
        accessorKey: "state",
        header: "STATE / ACADEMY",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <div className="flex flex-col min-w-[160px]">
              <span className="font-normal text-slate-800 dark:text-foreground text-xs flex items-center gap-1">
                <MapPin className="h-3 w-3 text-emerald-500 shrink-0" />
                {c.state}
              </span>
              {c.assignedAcademy && (
                <span className="text-[10px] text-slate-500 dark:text-muted-foreground truncate max-w-[170px]">
                  {c.assignedAcademy}
                </span>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "experienceYears",
        header: "EXPERIENCE",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <span className="text-xs font-normal text-slate-700 dark:text-slate-300">
              {c.experienceYears} Yrs
            </span>
          );
        },
      },
      {
        accessorKey: "status",
        header: "STATUS",
        cell: ({ row }) => {
          const c = row.original;
          if (!canAddCoach) {
            return (
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[10px] font-normal border inline-block",
                  c.status === "ACTIVE"
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                    : "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
                )}
              >
                {c.status}
              </span>
            );
          }
          return (
            <button
              type="button"
              onClick={() => handleToggleStatus(c._id || c.id || "")}
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[10px] font-normal cursor-pointer transition-all border",
                c.status === "ACTIVE"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                  : "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30 hover:bg-rose-500/25",
              )}
              title="Click to toggle status"
            >
              {c.status}
            </button>
          );
        },
      },
      {
        id: "actions",
        header: "ACTIONS",
        cell: ({ row }) => {
          const c = row.original;
          return (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCoachForView(c)}
              className="h-8 gap-1.5 rounded-xl border-slate-200 text-xs font-normal text-[#0284c7] hover:bg-sky-50 dark:hover:bg-sky-950/40 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>License Card</span>
            </Button>
          );
        },
      },
    ],
    [canAddCoach],
  );

  const stateOptions = useMemo(() => {
    if (Array.isArray(statesList) && statesList.length > 0) {
      return statesList.map((s: any) => ({
        label: s.name,
        value: s.name,
      }));
    }
    const fallbackStates = [
      "Andhra Pradesh",
      "Assam",
      "Bihar",
      "Delhi",
      "Gujarat",
      "Haryana",
      "Jharkhand",
      "Karnataka",
      "Kerala",
      "Madhya Pradesh",
      "Maharashtra",
      "Odisha",
      "Punjab",
      "Rajasthan",
      "Tamil Nadu",
      "Telangana",
      "Uttar Pradesh",
      "West Bengal",
    ];
    return fallbackStates.map((st) => ({ label: st, value: st }));
  }, [statesList]);

  const filtersConfig: FilterConfig[] = [
    {
      id: "state",
      label: "All States",
      options: stateOptions,
    },
    {
      id: "status",
      label: "All Statuses",
      options: [
        { label: "Active", value: "ACTIVE" },
        { label: "Suspended", value: "SUSPENDED" },
      ],
    },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Header with Title & Quick Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-foreground font-heading tracking-tight flex items-center gap-2.5">
            <Award className="h-7 w-7 text-[#0284c7]" />
            <span>
              {isStateAdmin
                ? `${userState} Coaches Panel`
                : "Coaches & Instructors Registry"}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
            {isStateAdmin
              ? `Coaches and NIS instructors deployed in ${userState}. Recognized by the National Federation.`
              : "National database of coaches, NIS instructors, and high-performance academy mentors."}
          </p>
        </div>

        {/* Action Button: Only for Federation & Super Admin */}
        {canAddCoach ? (
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="h-10 rounded-xl gap-2 font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Register Coach</span>
          </Button>
        ) : (
          <div className="flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs text-primary font-bold">
            <Lock className="h-4 w-4" />
            <span>National Federation Accredited Panel</span>
          </div>
        )}
      </div>

      {/* State Admin Notice Banner */}
      {isStateAdmin && (
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4 flex items-center gap-3 text-xs text-blue-900 dark:text-blue-200">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 font-bold">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <p className="font-bold">
              State Association View Mode ({userState})
            </p>
            <p className="text-muted-foreground mt-0.5">
              Coach accreditations and official licenses are issued by the
              National Apex Federation. State administrators have verified
              access to review coach assignments and credentials.
            </p>
          </div>
        </div>
      )}

      {/* 2. Top KPI Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-[#0284c7] font-bold">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              {isStateAdmin ? `${userState} Coaches` : "Total Licensed Coaches"}
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
              {scopedCoaches.length}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 font-bold">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Active Coaches
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
              {activeCoachesCount}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600 font-bold">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              {isStateAdmin ? "District Units" : "States Active"}
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
              {distinctStatesCount}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Live DataTable Component */}
      <DataTable
        columns={coachColumns}
        data={scopedCoaches}
        searchPlaceholder="Search coaches by name, email, license or state..."
        filters={filtersConfig}
        pageSize={10}
      />

      {/* 4. Modals */}
      <AddCoachModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCoach={handleAddCoach}
      />

      <ViewCoachModal
        isOpen={Boolean(selectedCoachForView)}
        onClose={() => setSelectedCoachForView(null)}
        coach={selectedCoachForView}
      />
    </div>
  );
}
