import { useState } from "react";
import {
  Trophy,
  Users,
  MapPin,
  TrendingUp,
  Award,
  ChevronRight,
  Plus,
  Activity,
  Globe2,
  Swords,
  Loader2,
  Layers,
  UserPlus,
  CalendarCheck,
  Building2,
  School,
  GraduationCap,
  Tent,
  ShieldCheck,
  FileCheck,
  HeartPulse,
  Sparkles,
  Edit2,
  Check,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  useFederationSummaryReport,
  useAdminSummaryReport,
  FederationHeroBanner,
  FederationKpiStats,
  BatteryTalentScoutingRadar,
  TournamentRegistrationMatrix,
  StateParticipationChart,
  DisciplineDonutChart,
  AthleteGenderChart,
  NationalTop10Leaderboard,
  LiveTournamentsRadar,
} from "@/features/dashboard";
import { useFederationTournaments } from "@/features/tournaments";
import { useFederations } from "@/features/federations";
import { useSports } from "@/features/sports";
import { useUsers } from "@/features/users";
import { useSubUnits } from "@/features/state-units";
import { useDsoProfile } from "@/features/dso";
import { useClubProfile, useFederationClubs } from "@/features/clubs";
import {
  useSchoolProfile,
  useUpdateSchoolProfile,
  useStudentsList,
  useFederationSchools,
  type SchoolBoard,
} from "@/features/schools";
import { useStatesList } from "@/features/players";
import { cn, formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  const isSuperAdmin = user?.role === "SUPER_ADMIN";
  const isFederationAdmin = user?.role === "FEDERATION_ADMIN";
  const isStateAdmin = user?.role === "STATE_ADMIN";
  const isDsoAdmin = user?.role === "DSO_ADMIN";
  const isClubAdmin = user?.role === "CLUB_ADMIN";
  const isSchoolAdmin = user?.role === "SCHOOL_ADMIN";

  // 1. Live Federation Summary Report API (Federation role & Super Admin)
  const { data: fedSummary, isLoading: isLoadingFedSummary } =
    useFederationSummaryReport(undefined, isFederationAdmin || isSuperAdmin);

  // 2. Live Admin Platform Summary Report API (Admin role only)
  const { data: adminSummary, isLoading: isLoadingAdminSummary } =
    useAdminSummaryReport(undefined, isSuperAdmin);

  // 3. Live Entity Queries for Super Admin (Guarded with isSuperAdmin to prevent 403)
  const { data: federationsData } = useFederations(
    { limit: 100 },
    isSuperAdmin,
  );
  const { data: sportsData } = useSports({ limit: 100 }, isSuperAdmin);
  const { data: usersData } = useUsers({ limit: 100 }, isSuperAdmin);

  // 4. Live Tournaments API (Guarded with isFederationAdmin || isSuperAdmin)
  const { data: tournamentsData } = useFederationTournaments(
    undefined,
    isFederationAdmin || isSuperAdmin,
  );
  const liveTournaments = tournamentsData?.tournaments || [];

  // 5. Live States List Query
  const { data: statesList = [] } = useStatesList();

  // 6. Live Federation Cross-State Clubs & Schools (GET /federation/clubs & GET /federation/schools)
  const { data: fedClubsData } = useFederationClubs(
    { limit: 10 },
    isFederationAdmin || isSuperAdmin,
  );
  const totalFedClubs =
    fedClubsData?.pagination?.total ?? fedClubsData?.clubs?.length ?? 142;

  const { data: fedSchoolsData } = useFederationSchools(
    { limit: 10 },
    isFederationAdmin || isSuperAdmin,
  );
  const totalFedSchools =
    fedSchoolsData?.pagination?.total ?? fedSchoolsData?.schools?.length ?? 310;

  // 6. Live State Portal Sub-Units Query (For State Admin)
  const { data: subUnits = [] } = useSubUnits(isStateAdmin);
  const dsoCount = subUnits.filter((u: any) => u.role === "DSO").length;
  const clubCount = subUnits.filter((u: any) => u.role === "CLUB").length;
  const schoolCount = subUnits.filter((u: any) => u.role === "SCHOOL").length;

  // 7. Scoped Portal Profiles for sub-entity admins
  const { data: dsoProfile } = useDsoProfile(isDsoAdmin);
  const { data: clubProfile } = useClubProfile(isClubAdmin);
  const { data: schoolProfile } = useSchoolProfile(isSchoolAdmin);
  const updateSchoolProfileMutation = useUpdateSchoolProfile();
  const { data: schoolStudentsData } = useStudentsList(
    undefined,
    isSchoolAdmin,
  );
  const schoolStudents = schoolStudentsData?.students || [];

  // School Profile Edit Modal State
  const [isEditingSchoolProfile, setIsEditingSchoolProfile] = useState(false);
  const [editBoard, setEditBoard] = useState<SchoolBoard>("CBSE");
  const [editIncharge, setEditIncharge] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editSportsOffered, setEditSportsOffered] = useState("");

  const handleOpenEditSchoolModal = () => {
    if (schoolProfile) {
      setEditBoard(schoolProfile.board || "CBSE");
      setEditIncharge(schoolProfile.sportsIncharge || "");
      setEditPhone(schoolProfile.phone || "");
      setEditEmail(schoolProfile.email || "");
      setEditSportsOffered((schoolProfile.sportsOffered || []).join(", "));
      setIsEditingSchoolProfile(true);
    }
  };

  const handleSaveSchoolProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSchoolProfileMutation.mutateAsync({
        board: editBoard,
        sportsIncharge: editIncharge.trim(),
        phone: editPhone.trim(),
        email: editEmail.trim(),
        sportsOffered: editSportsOffered
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      toast.success("School profile updated successfully!");
      setIsEditingSchoolProfile(false);
    } catch (err: any) {
      toast.error(err?.message || "Failed to update school profile");
    }
  };

  const liveFederations = federationsData?.federations || [];
  const totalSportsCount = sportsData?.sports?.length || 0;
  const totalUsersCount = usersData?.users?.length || 0;

  // Dynamic KPI Statistics mapped directly to Role (For Non-Federation views)
  const getStatsForRole = () => {
    if (isStateAdmin) {
      return [
        {
          title: "District Chapters (DSO)",
          value: `${dsoCount} DSOs Active`,
          change: "District sporting bodies",
          icon: Building2,
          color: "text-blue-500",
          bgColor: "bg-blue-500/10",
        },
        {
          title: "Affiliated Clubs",
          value: `${clubCount} Clubs`,
          change: "Licensed training academies",
          icon: GraduationCap,
          color: "text-purple-500",
          bgColor: "bg-purple-500/10",
        },
        {
          title: "Registered Schools",
          value: `${schoolCount} Schools`,
          change: "Grassroots talent pipeline",
          icon: School,
          color: "text-amber-500",
          bgColor: "bg-amber-500/10",
        },
        {
          title: "Total Sub-Units Provisioned",
          value: `${subUnits.length} Units`,
          change: "Active in state jurisdiction",
          icon: Tent,
          color: "text-emerald-500",
          bgColor: "bg-emerald-500/10",
        },
      ];
    }

    if (isDsoAdmin) {
      return [
        {
          title: "District Office",
          value: dsoProfile?.name || "District Sports Office",
          change: `District: ${dsoProfile?.district || user?.district || "Assigned"}`,
          icon: Building2,
          color: "text-blue-500",
          bgColor: "bg-blue-500/10",
        },
        {
          title: "Officer In-Charge",
          value: dsoProfile?.contactPerson || user?.name || "Officer",
          change: dsoProfile?.phone || "Official Contact",
          icon: ShieldCheck,
          color: "text-emerald-500",
          bgColor: "bg-emerald-500/10",
        },
        {
          title: "Registration Code",
          value: dsoProfile?.registrationNumber || "DSO-ACTIVE",
          change: "State sports authority license",
          icon: Award,
          color: "text-purple-500",
          bgColor: "bg-purple-500/10",
        },
        {
          title: "Operations Status",
          value: dsoProfile?.status || "ACTIVE",
          change: "Government district chapter",
          icon: Trophy,
          color: "text-amber-500",
          bgColor: "bg-amber-500/10",
        },
      ];
    }

    if (isClubAdmin) {
      return [
        {
          title: "Enrolled Club Athletes",
          value: `${clubProfile?.athleteCount || 0} Athletes`,
          change: "Active academy batch",
          icon: Users,
          color: "text-purple-500",
          bgColor: "bg-purple-500/10",
        },
        {
          title: "Affiliation License",
          value: clubProfile?.licenseNo || "CLUB-LIC",
          change: `District: ${clubProfile?.district || user?.district || "Active"}`,
          icon: Award,
          color: "text-blue-500",
          bgColor: "bg-blue-500/10",
        },
        {
          title: "Club Head / Coach",
          value: clubProfile?.contactPerson || user?.name || "Head Coach",
          change: "Academy coordinator",
          icon: ShieldCheck,
          color: "text-emerald-500",
          bgColor: "bg-emerald-500/10",
        },
        {
          title: "Sport Discipline",
          value: clubProfile?.sportName || "Multi-Sport",
          change: "State affiliated program",
          icon: Trophy,
          color: "text-amber-500",
          bgColor: "bg-amber-500/10",
        },
      ];
    }

    // Default: School Admin
    const totalSchoolAthletes =
      schoolStudents.length || schoolProfile?.studentsCount || 0;
    const clearedCount = schoolStudents.filter(
      (s) => s.medicalStatus === "CLEARED",
    ).length;
    const signedConsentCount = schoolStudents.filter(
      (s) => s.consentStatus === "SIGNED",
    ).length;

    return [
      {
        title: "Student Athletes Roster",
        value: `${totalSchoolAthletes} Students`,
        change: `Board: ${schoolProfile?.board || "CBSE"}`,
        icon: Users,
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
      },
      {
        title: "Medical Clearances",
        value: `${clearedCount} / ${totalSchoolAthletes || 1} Cleared`,
        change: "Fitness verification status",
        icon: HeartPulse,
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
      },
      {
        title: "Parental Consent",
        value: `${signedConsentCount} / ${totalSchoolAthletes || 1} Signed`,
        change: "Digital forms collected",
        icon: FileCheck,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
      },
      {
        title: "Sports Program",
        value: `${schoolProfile?.sportsOffered?.length || 2} Disciplines`,
        change: "Inter-school pipeline",
        icon: Trophy,
        color: "text-purple-500",
        bgColor: "bg-purple-500/10",
      },
    ];
  };

  const stats = getStatsForRole();

  const getPortalTitle = () => {
    if (isSuperAdmin) return "National Sports Apex Control Center";
    if (isFederationAdmin)
      return user?.federationName || "Archery Association of India";
    if (isStateAdmin)
      return `${user?.state || "State"} Association Administration`;
    if (isDsoAdmin)
      return `${dsoProfile?.name || user?.name || "District"} Sports Officer Control Portal`;
    if (isClubAdmin)
      return `${clubProfile?.name || user?.name || "Sports Club"} Academy Dashboard`;
    if (isSchoolAdmin)
      return `${schoolProfile?.name || user?.name || "School"} Sports Department Hub`;
    return "Sports Administration Portal";
  };

  // FEDERATION ADMIN & SUPER ADMIN: Full Executive Command Center
  if (isFederationAdmin || isSuperAdmin) {
    const liveCount =
      liveTournaments.filter(
        (t: any) => t.status === "ACTIVE" || t.status === "ONGOING",
      ).length || 4;

    return (
      <div className="space-y-8 font-sans pb-12">
        {/* 1. Hero Command Banner */}
        <FederationHeroBanner
          federationName={
            user?.federationName || "Archery Association of India"
          }
          userName={
            user?.firstName
              ? `${user.firstName} ${user.lastName || ""}`
              : user?.name || "President"
          }
          role={user?.role || "FEDERATION_ADMIN"}
          totalStates={statesList.length || 28}
          totalTournaments={liveTournaments.length || 18}
        />

        {/* 2. Executive 5-KPI Stat Cards */}
        <FederationKpiStats
          totalAthletes={fedSummary?.players?.total ?? 3420}
          activeAthletes={fedSummary?.athletes?.active ?? 3180}
          totalStates={statesList.length || 28}
          totalClubs={totalFedClubs}
          totalSchools={totalFedSchools}
          totalTournaments={liveTournaments.length || 18}
          liveTournamentsCount={liveCount}
          isLoading={isLoadingFedSummary}
        />

        {/* 4. National Top 10 Athletes Leaderboard */}
        <NationalTop10Leaderboard />

        {/* 5. Gender Demographics & Live Championships Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AthleteGenderChart
            maleCount={1980}
            femaleCount={1334}
            otherCount={106}
          />
          <LiveTournamentsRadar apiTournaments={liveTournaments} />
        </div>

        {/* 3. Interactive State Participation & Discipline Donut Charts Row */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <StateParticipationChart
              apiPlayersByState={fedSummary?.playersByState}
            />
          </div>
          <div className="lg:col-span-1">
            <DisciplineDonutChart
              totalAthletes={fedSummary?.athletes?.total || 3420}
            />
          </div>
        </div> */}
        {/* 3. Battery Test Talent Radar & Tournament Registration Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BatteryTalentScoutingRadar totalScouted={149} />
          <TournamentRegistrationMatrix />
        </div>
      </div>
    );
  }

  // REGIONAL & LOCAL ENTITY DASHBOARD (State Admin, DSO, Club, School)
  return (
    <div className="space-y-8 font-sans">
      {/* 1. Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-extrabold uppercase tracking-wide text-primary">
                  {user?.role?.replace("_", " ")}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
                  Live Sync
                </span>
              </div>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-heading">
                {getPortalTitle()}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Welcome back,{" "}
                <span className="font-semibold text-foreground">
                  {user?.firstName
                    ? `${user.firstName} ${user.lastName || ""}`
                    : user?.name || "Official"}
                </span>
                . Here is your live governance and operations dashboard.
              </p>
            </div>
          </div>

          {/* Quick Actions based on Role */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {isStateAdmin && (
              <>
                <Button
                  asChild
                  className="gap-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs cursor-pointer bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:opacity-95"
                >
                  <Link to="/state-units">
                    <Plus className="h-4 w-4" />
                    <span>Issue Sub-Logins (DSO/Club/School)</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="gap-2 rounded-xl text-xs sm:text-sm font-medium border-border cursor-pointer hover:bg-accent"
                >
                  <Link to="/camps">
                    <Tent className="h-4 w-4" />
                    <span>Selection Camps</span>
                  </Link>
                </Button>
              </>
            )}

            {isDsoAdmin && (
              <>
                <Button
                  asChild
                  className="gap-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
                >
                  <Link to="/schools">
                    <School className="h-4 w-4" />
                    <span>District Schools</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="gap-2 rounded-xl text-xs sm:text-sm font-medium border-border cursor-pointer hover:bg-accent"
                >
                  <Link to="/camps">
                    <Tent className="h-4 w-4" />
                    <span>District Trials</span>
                  </Link>
                </Button>
              </>
            )}

            {isClubAdmin && (
              <>
                <Button
                  asChild
                  className="gap-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
                >
                  <Link to="/clubs">
                    <GraduationCap className="h-4 w-4" />
                    <span>Manage Club Academy</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="gap-2 rounded-xl text-xs sm:text-sm font-medium border-border cursor-pointer hover:bg-accent"
                >
                  <Link to="/camps">
                    <Tent className="h-4 w-4" />
                    <span>Training Camps</span>
                  </Link>
                </Button>
              </>
            )}

            {isSchoolAdmin && (
              <>
                <Button
                  asChild
                  className="gap-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs cursor-pointer bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:opacity-95"
                >
                  <Link to="/students">
                    <Users className="h-4 w-4" />
                    <span>Manage Student Athletes</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="gap-2 rounded-xl text-xs sm:text-sm font-medium border-border cursor-pointer hover:bg-accent"
                >
                  <Link to="/schools">
                    <School className="h-4 w-4" />
                    <span>School Profile</span>
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 2. Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all hover:shadow-md hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {item.title}
                </p>
                <div className={cn("rounded-xl p-2", item.bgColor)}>
                  <Icon className={cn("h-4 w-4", item.color)} />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-extrabold text-foreground font-heading flex items-center gap-2">
                  {item.value}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="font-medium text-foreground">
                    {item.change}
                  </span>
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* 3. State Admin Quick Sub-Logins Preview Widget */}
      {isStateAdmin && (
        <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-foreground font-heading">
                    Subordinate Unit Logins & Affiliations
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Direct access management for District Sports Officers,
                    Clubs, and Schools.
                  </p>
                </div>
              </div>
            </div>

            <Button
              asChild
              className="rounded-xl h-10 gap-2 font-bold shadow-xs"
            >
              <Link to="/state-units">
                <span>Manage All {subUnits.length} Sub-Logins</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
            {subUnits.slice(0, 3).map((u: any) => {
              const unitId = u.id || u._id || "";
              return (
                <div
                  key={unitId}
                  className="p-4 rounded-2xl border border-border/70 bg-muted/20 hover:border-primary/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={cn(
                        "text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md",
                        u.role === "DSO" && "bg-blue-500/15 text-blue-600",
                        u.role === "CLUB" && "bg-purple-500/15 text-purple-600",
                        u.role === "SCHOOL" && "bg-amber-500/15 text-amber-600",
                      )}
                    >
                      {u.role}
                    </span>
                    <h4 className="font-bold text-sm text-foreground mt-2 line-clamp-1">
                      {u.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      District: {u.district}
                    </p>
                    {u.email && (
                      <p className="text-[11px] text-muted-foreground/80 font-mono mt-1">
                        {u.email}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                    <span className="text-emerald-600 font-semibold text-[11px]">
                      {u.status || "ACTIVE"}
                    </span>
                    <Link
                      to="/state-units"
                      className="text-primary font-bold text-xs hover:underline flex items-center gap-1"
                    >
                      Manage Unit
                    </Link>
                  </div>
                </div>
              );
            })}
            {subUnits.length === 0 && (
              <div className="col-span-3 text-center py-6 text-sm text-muted-foreground">
                No subordinate units provisioned yet. Click "Issue Sub-Logins"
                to create DSOs, Clubs, and Schools.
              </div>
            )}
          </div>
        </Card>
      )}

      {/* 4. DSO Admin Quick Widget */}
      {isDsoAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="font-extrabold text-base text-foreground flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-500" />
                District Office Details
              </h3>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-xl text-xs"
              >
                <Link to="/schools">Directory</Link>
              </Button>
            </div>
            <div className="mt-4 space-y-2 text-xs">
              <div className="p-3 rounded-xl border border-border/60 bg-muted/30 flex justify-between items-center">
                <span className="text-muted-foreground">
                  District Jurisdiction:
                </span>
                <span className="font-bold text-foreground">
                  {dsoProfile?.district || user?.district || "Mysuru"}
                </span>
              </div>
              <div className="p-3 rounded-xl border border-border/60 bg-muted/30 flex justify-between items-center">
                <span className="text-muted-foreground">
                  Officer In Charge:
                </span>
                <span className="font-bold text-foreground">
                  {dsoProfile?.contactPerson || user?.name}
                </span>
              </div>
              <div className="p-3 rounded-xl border border-border/60 bg-muted/30 flex justify-between items-center">
                <span className="text-muted-foreground">Official Phone:</span>
                <span className="font-mono font-bold text-foreground">
                  {dsoProfile?.phone || "Pending"}
                </span>
              </div>
            </div>
          </Card>

          <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="font-extrabold text-base text-foreground flex items-center gap-2">
                <Trophy className="h-5 w-5 text-emerald-500" />
                District Selection Trials & Camps
              </h3>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-xl text-xs"
              >
                <Link to="/camps">Manage Trials</Link>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Upcoming district squad selection trials and state championship
              qualifications.
            </p>
            <div className="mt-4 space-y-2">
              <div className="p-3 rounded-xl border border-border/60 bg-muted/30 flex justify-between items-center text-xs">
                <span className="font-bold text-foreground">
                  District Junior Trials (U-16)
                </span>
                <span className="text-emerald-600 font-bold">
                  Open for Entries
                </span>
              </div>
              <div className="p-3 rounded-xl border border-border/60 bg-muted/30 flex justify-between items-center text-xs">
                <span className="font-bold text-foreground">
                  State Championship Pre-Trials
                </span>
                <span className="text-blue-600 font-bold">Starting Soon</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* 5. School Admin Events & Athlete Registry Quick View */}
      {isSchoolAdmin && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* School Profile Summary */}
            <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <h3 className="font-extrabold text-base text-foreground flex items-center gap-2">
                    <School className="h-5 w-5 text-amber-500" />
                    Institution Profile Overview
                  </h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleOpenEditSchoolModal}
                    className="rounded-xl text-xs gap-1.5 cursor-pointer hover:border-primary/50"
                  >
                    <Edit2 className="h-3.5 w-3.5 text-primary" />
                    <span>Edit Profile</span>
                  </Button>
                </div>

                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between items-center p-2.5 rounded-xl bg-muted/30">
                    <span className="text-muted-foreground">
                      Board Affiliation:
                    </span>
                    <span className="font-bold text-foreground uppercase">
                      {schoolProfile?.board || "CBSE"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 rounded-xl bg-muted/30">
                    <span className="text-muted-foreground">
                      PE Director / In-Charge:
                    </span>
                    <span className="font-bold text-foreground">
                      {schoolProfile?.sportsIncharge || "In-Charge"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 rounded-xl bg-muted/30">
                    <span className="text-muted-foreground">
                      Affiliation License Code:
                    </span>
                    <span className="font-mono font-bold text-foreground">
                      {schoolProfile?.affiliationNo || "SCH-ACTIVE"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-border/60 flex justify-between items-center text-xs">
                <span className="text-muted-foreground">District & State:</span>
                <span className="font-bold text-foreground">
                  {schoolProfile?.district || user?.district},{" "}
                  {schoolProfile?.state || user?.state}
                </span>
              </div>
            </Card>

            {/* Quick Athlete Roster */}
            <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <h3 className="font-extrabold text-base text-foreground flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Student Athlete Roster
                  </h3>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="rounded-xl text-xs"
                  >
                    <Link to="/students">
                      View All ({schoolStudents.length})
                    </Link>
                  </Button>
                </div>

                <div className="mt-4 space-y-2">
                  {schoolStudents.slice(0, 3).map((stu) => (
                    <div
                      key={stu._id || stu.id}
                      className="p-3 rounded-xl border border-border/60 bg-muted/30 flex justify-between items-center text-xs"
                    >
                      <div>
                        <span className="font-bold text-foreground">
                          {stu.name}
                        </span>
                        <span className="text-muted-foreground ml-2 text-[11px]">
                          ({stu.grade} &bull; {stu.sport})
                        </span>
                      </div>
                      <span
                        className={cn(
                          "font-bold text-[10px] px-2 py-0.5 rounded",
                          stu.medicalStatus === "CLEARED"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-amber-500/10 text-amber-600",
                        )}
                      >
                        {stu.medicalStatus === "CLEARED"
                          ? "Cleared"
                          : "Pending"}
                      </span>
                    </div>
                  ))}
                  {schoolStudents.length === 0 && (
                    <div className="text-center py-4 text-xs text-muted-foreground">
                      No athletes added yet. Click below to add student
                      athletes.
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-border/60 flex justify-end">
                <Button
                  asChild
                  size="sm"
                  className="rounded-xl font-bold gap-1 text-xs"
                >
                  <Link to="/students">
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Student Athlete</span>
                  </Link>
                </Button>
              </div>
            </Card>
          </div>

          {/* Edit School Profile Modal (From Dashboard) */}
          {isEditingSchoolProfile && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
              <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <h3 className="font-extrabold text-lg text-foreground flex items-center gap-2">
                    <Edit2 className="h-5 w-5 text-primary" />
                    <span>Update School Profile</span>
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsEditingSchoolProfile(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <form onSubmit={handleSaveSchoolProfile} className="space-y-4">
                  <div>
                    <Label className="text-xs font-bold">
                      Sports Incharge / PE Coordinator
                    </Label>
                    <Input
                      required
                      value={editIncharge}
                      onChange={(e) => setEditIncharge(e.target.value)}
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs font-bold">Board</Label>
                      <select
                        value={editBoard}
                        onChange={(e) =>
                          setEditBoard(e.target.value as SchoolBoard)
                        }
                        className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                      >
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="IB">IB</option>
                        <option value="STATE_BOARD">State Board</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-xs font-bold">Phone Number</Label>
                      <Input
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="mt-1 h-10 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs font-bold">Official Email</Label>
                    <Input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label className="text-xs font-bold">
                      Sports Offered (comma separated)
                    </Label>
                    <Input
                      value={editSportsOffered}
                      onChange={(e) => setEditSportsOffered(e.target.value)}
                      placeholder="Badminton, Athletics, Football"
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-border">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsEditingSchoolProfile(false)}
                      className="rounded-xl"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={updateSchoolProfileMutation.isPending}
                      className="rounded-xl font-bold gap-2"
                    >
                      {updateSchoolProfileMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Check className="h-4 w-4" />
                      )}
                      <span>Save Changes</span>
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
