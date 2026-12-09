// src/pages/schools/schools-page.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  School,
  Search,
  Plus,
  MapPin,
  Users,
  Trophy,
  Phone,
  Mail,
  ShieldCheck,
  Check,
  X,
  Loader2,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Sparkles,
  KeyRound,
  ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth.store";
import {
  useSchoolsList,
  useCreateSchool,
  useDeleteSchool,
  useSchoolProfile,
  useUpdateSchoolProfile,
  type SchoolItem,
  type SchoolBoard,
  type SchoolStatus,
} from "@/features/schools";
import { useStatesList } from "@/features/players";

export default function SchoolsPage() {
  const user = useAuthStore((state) => state.user);
  const isSchoolAdmin = user?.role === "SCHOOL_ADMIN";
  const isFederationAdmin =
    user?.role === "FEDERATION_ADMIN" || user?.role === "SUPER_ADMIN";

  // 1. School Portal: Own profile query & mutation
  const { data: schoolProfile, isLoading: isLoadingProfile } = useSchoolProfile(isSchoolAdmin);
  const updateProfileMutation = useUpdateSchoolProfile();

  // 2. Filter states
  const [search, setSearch] = useState("");
  const [boardFilter, setBoardFilter] = useState<string>("ALL");
  const [selectedState, setSelectedState] = useState<string>("ALL");

  // 3. Schools query (Federation Admin uses /federation/schools cross-state, State Admin uses /state/schools)
  const { data: schoolsData, isLoading: isLoadingSchools } = useSchoolsList(
    {
      search: search || undefined,
      board: boardFilter === "ALL" ? undefined : boardFilter,
      stateId: selectedState !== "ALL" ? selectedState : undefined,
    },
    !isSchoolAdmin,
    isFederationAdmin
  );
  const createSchoolMutation = useCreateSchool();
  const deleteSchoolMutation = useDeleteSchool();
  const { data: statesData = [] } = useStatesList();

  // Modals
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Edit Profile Form State (For School Admin)
  const [editBoard, setEditBoard] = useState<SchoolBoard>("CBSE");
  const [editIncharge, setEditIncharge] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editSportsOffered, setEditSportsOffered] = useState("");

  // Affiliate New School Form State (For State Admin)
  const [newName, setNewName] = useState("");
  const [newDistrict, setNewDistrict] = useState(user?.district || user?.state || "Bengaluru");
  const [newBoard, setNewBoard] = useState<SchoolBoard>("CBSE");
  const [newIncharge, setNewIncharge] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newAffiliationNo, setNewAffiliationNo] = useState("");
  const [newSportsOffered, setNewSportsOffered] = useState("Badminton, Athletics, Football");
  const [createAdminLogin, setCreateAdminLogin] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const rawSchools: SchoolItem[] = schoolsData?.schools || [];
  const schools: SchoolItem[] = rawSchools.filter((s) => {
    if (selectedState === "ALL") return true;
    return (
      (s.state || "").toLowerCase() === selectedState.toLowerCase() ||
      (s as any).stateId === selectedState
    );
  });
  const totalStudents = schools.reduce((acc, s) => acc + (s.studentsCount || 0), 0);

  // -------------------------------------------------------------
  // School Admin Profile Handlers
  // -------------------------------------------------------------
  const handleStartEditProfile = () => {
    if (schoolProfile) {
      setEditBoard(schoolProfile.board || "CBSE");
      setEditIncharge(schoolProfile.sportsIncharge || "");
      setEditPhone(schoolProfile.phone || "");
      setEditEmail(schoolProfile.email || "");
      setEditSportsOffered((schoolProfile.sportsOffered || []).join(", "));
      setIsEditingProfile(true);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfileMutation.mutateAsync({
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
      setIsEditingProfile(false);
    } catch (err: any) {
      toast.error(err?.message || "Failed to update school profile");
    }
  };

  // -------------------------------------------------------------
  // State Admin Affiliate Handlers
  // -------------------------------------------------------------
  const handleAutoFillCredentials = () => {
    if (!newDistrict || !newName) {
      toast.error("Please enter School Name and District first");
      return;
    }
    const slug = (newDistrict + "." + newName.split(" ")[0])
      .toLowerCase()
      .replace(/[^a-z0-9.]/g, "");
    setAdminEmail(`school.${slug}@axeplay.sports`);
    setAdminPassword(`School@${newDistrict.slice(0, 3).toUpperCase()}2026!`);
  };

  const handleAffiliateSchool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDistrict.trim() || !newEmail.trim()) {
      toast.error("Please fill in required school name, district, and email.");
      return;
    }

    try {
      const payload: any = {
        name: newName.trim(),
        district: newDistrict.trim(),
        board: newBoard,
        sportsIncharge: newIncharge.trim() || "Sports Coordinator",
        email: newEmail.trim(),
        phone: newPhone.trim() || "+91 98000 00000",
        affiliationNo:
          newAffiliationNo.trim() ||
          `SCH-${(user?.state || "IN").slice(0, 2).toUpperCase()}-${newDistrict.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        sportsOffered: newSportsOffered
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        status: "AFFILIATED" as SchoolStatus,
      };

      if (createAdminLogin && adminEmail && adminPassword) {
        payload.admin = {
          email: adminEmail.trim(),
          password: adminPassword,
        };
      }

      await createSchoolMutation.mutateAsync(payload);
      toast.success(`School "${newName}" affiliated successfully!`);
      setIsAffiliateModalOpen(false);

      // Reset form
      setNewName("");
      setNewIncharge("");
      setNewEmail("");
      setNewPhone("");
      setNewAffiliationNo("");
      setCreateAdminLogin(false);
      setAdminEmail("");
      setAdminPassword("");
    } catch (err: any) {
      toast.error(err?.message || "Failed to affiliate school");
    }
  };

  const handleDeleteSchool = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove "${name}" and its affiliated portal access?`)) {
      return;
    }
    try {
      await deleteSchoolMutation.mutateAsync(id);
      toast.success(`Removed school: ${name}`);
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete school");
    }
  };

  // -------------------------------------------------------------
  // RENDER: 1. SCHOOL ADMIN VIEW (Own Portal)
  // -------------------------------------------------------------
  if (isSchoolAdmin) {
    if (isLoadingProfile) {
      return (
        <div className="flex h-[400px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                School Administrator Portal
              </span>
              <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {schoolProfile?.status || "AFFILIATED"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading mt-2 flex items-center gap-2.5">
              <School className="h-7 w-7 text-primary" />
              <span>{schoolProfile?.name || "My Educational Institution"}</span>
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Affiliation: <span className="font-mono font-bold text-foreground">{schoolProfile?.affiliationNo || "SCH-ACTIVE"}</span> • District:{" "}
              <span className="font-bold text-foreground">{schoolProfile?.district}</span> • State:{" "}
              <span className="font-bold text-foreground">{schoolProfile?.state}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/students">
              <Button className="rounded-xl h-10 gap-2 font-bold shadow-xs cursor-pointer">
                <Users className="h-4 w-4" />
                <span>Manage Student Athletes</span>
              </Button>
            </Link>

            <Button
              onClick={handleStartEditProfile}
              variant="outline"
              className="rounded-xl h-10 gap-2 font-bold cursor-pointer"
            >
              <Edit2 className="h-4 w-4 text-primary" />
              <span>Edit Profile</span>
            </Button>
          </div>
        </div>

        {/* Institution KPI Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Registered Athletes</p>
                <h3 className="text-2xl font-extrabold text-foreground">
                  {schoolProfile?.studentsCount || 0}
                </h3>
              </div>
            </div>
          </Card>

          <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 font-bold">
                <School className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Educational Board</p>
                <h3 className="text-xl font-extrabold text-foreground uppercase">
                  {schoolProfile?.board || "CBSE"}
                </h3>
              </div>
            </div>
          </Card>

          <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 font-bold">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Sports Program</p>
                <h3 className="text-xl font-extrabold text-foreground">
                  {schoolProfile?.sportsOffered?.length || 0} Sports
                </h3>
              </div>
            </div>
          </Card>

          <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Affiliation Status</p>
                <h3 className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 uppercase">
                  {schoolProfile?.status || "AFFILIATED"}
                </h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Profile Details Card */}
        <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-border/60 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-foreground">Institution Information</h2>
              <p className="text-xs text-muted-foreground">Official registered records with State Sports Authority</p>
            </div>
            <span className="text-xs font-mono bg-muted px-3 py-1 rounded-lg border border-border/60">
              ID: {schoolProfile?._id || schoolProfile?.id}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Sports Incharge / PE Head
              </span>
              <p className="text-sm font-bold text-foreground">
                {schoolProfile?.sportsIncharge || "Not specified"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" />
                Official Email Address
              </span>
              <p className="text-sm font-mono font-bold text-foreground">
                {schoolProfile?.email || "Not specified"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
                Contact Phone
              </span>
              <p className="text-sm font-bold text-foreground">
                {schoolProfile?.phone || "Not specified"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                District & State Jurisdiction
              </span>
              <p className="text-sm font-bold text-foreground">
                {schoolProfile?.district}, {schoolProfile?.state}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">Educational Board</span>
              <p className="text-sm font-bold text-foreground uppercase">
                {schoolProfile?.board || "CBSE"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">Affiliation License Code</span>
              <p className="text-sm font-mono font-bold text-foreground">
                {schoolProfile?.affiliationNo || "Pending"}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-border/60">
            <span className="text-xs text-muted-foreground font-medium">Sports Program & Disciplines Offered:</span>
            <div className="flex flex-wrap gap-2">
              {(schoolProfile?.sportsOffered || ["Badminton", "Athletics"]).map((sport) => (
                <span
                  key={sport}
                  className="rounded-xl bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold text-primary"
                >
                  {sport}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Edit School Profile Modal */}
        {isEditingProfile && (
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
                  onClick={() => setIsEditingProfile(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <Label className="text-xs font-bold">Sports Incharge / PE Coordinator</Label>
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
                      onChange={(e) => setEditBoard(e.target.value as SchoolBoard)}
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
                  <Label className="text-xs font-bold">Sports Offered (comma separated)</Label>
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
                    onClick={() => setIsEditingProfile(false)}
                    className="rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    className="rounded-xl font-bold gap-2"
                  >
                    {updateProfileMutation.isPending ? (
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
    );
  }

  // -------------------------------------------------------------
  // RENDER: 2. STATE ADMIN / FEDERATION VIEW (Directory of all schools)
  // -------------------------------------------------------------
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
            <School className="h-7 w-7 text-primary" />
            <span>Schools & Institutions Directory</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {isFederationAdmin
              ? "National Directory: View registered schools and grassroots talent pipeline across all states."
              : "Registered schools, physical education departments, and inter-school talent pipeline."}
          </p>
        </div>

        {!isFederationAdmin ? (
          <Button
            onClick={() => setIsAffiliateModalOpen(true)}
            className="rounded-xl h-10 gap-2 font-bold shadow-xs cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Affiliate New School</span>
          </Button>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
            <span>Federation View (All States)</span>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <School className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Affiliated Schools</p>
              <h3 className="text-xl font-extrabold text-foreground">{schools.length}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Enrolled Student Athletes</p>
              <h3 className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {totalStudents.toLocaleString()}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 font-bold">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">District Meets Active</p>
              <h3 className="text-xl font-extrabold text-amber-600 dark:text-amber-400">Live</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Search & Filters Row */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search school name, incharge, or district..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* State Filter Dropdown */}
          {statesData.length > 0 && (
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="h-10 px-3 rounded-xl border border-border bg-card text-foreground text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="ALL">All States ({rawSchools.length} Schools)</option>
              {statesData.map((s: any) => (
                <option key={s._id || s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          )}

          <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/60 overflow-x-auto">
            {[
              { id: "ALL", label: "All Boards" },
              { id: "CBSE", label: "CBSE" },
              { id: "ICSE", label: "ICSE" },
              { id: "IB", label: "IB" },
              { id: "STATE_BOARD", label: "State Board" },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => setBoardFilter(b.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  boardFilter === b.id
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading state */}
      {isLoadingSchools && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoadingSchools && schools.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center rounded-3xl border border-dashed border-border p-8 bg-card/50">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
            <School className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-bold text-foreground">No Educational Institutions Found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            {isFederationAdmin
              ? "No schools found matching the selected state or board filter."
              : "No schools match the current filter or none have been affiliated yet."}
          </p>
          {!isFederationAdmin && (
            <Button
              onClick={() => setIsAffiliateModalOpen(true)}
              className="mt-4 rounded-xl gap-2 font-bold"
            >
              <Plus className="h-4 w-4" />
              <span>Affiliate First School</span>
            </Button>
          )}
        </div>
      )}

      {/* School Cards Grid */}
      {!isLoadingSchools && schools.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {schools.map((school) => {
            const schoolId = school._id || school.id || "";
            return (
              <Card
                key={schoolId}
                className="rounded-3xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-xl border border-amber-500/20">
                        🏫
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold text-amber-600 bg-amber-500/15 px-2 py-0.5 rounded-md uppercase">
                          {school.board || "CBSE"}
                        </span>
                        <h3 className="font-extrabold text-sm text-foreground mt-1 line-clamp-1">
                          {school.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        {school.status || "AFFILIATED"}
                      </span>
                      {!isFederationAdmin && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteSchool(schoolId, school.name)}
                          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg cursor-pointer"
                          title="Remove school affiliation"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>
                      {school.district}, {school.state}
                    </span>
                  </p>

                  {/* Sports Offered Tags */}
                  {school.sportsOffered && school.sportsOffered.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {school.sportsOffered.map((sport) => (
                        <span
                          key={sport}
                          className="text-[10px] font-semibold bg-muted px-2 py-0.5 rounded-md text-foreground"
                        >
                          {sport}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Incharge Details */}
                  <div className="rounded-2xl border border-border/60 bg-muted/30 p-3 space-y-1.5 text-xs text-muted-foreground">
                    <p className="text-foreground font-medium flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                      {school.sportsIncharge || "Sports Coordinator"}
                    </p>
                    {school.email && (
                      <p className="flex items-center gap-2 font-mono text-[11px]">
                        <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate">{school.email}</span>
                      </p>
                    )}
                    {school.phone && (
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>{school.phone}</span>
                      </p>
                    )}
                    {school.affiliationNo && (
                      <p className="text-[10px] font-mono text-muted-foreground">
                        Code: {school.affiliationNo}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    Active Student Roster:
                  </span>
                  <span className="font-extrabold text-foreground text-sm">
                    {school.studentsCount || 0} Students
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Affiliate School Modal */}
      {isAffiliateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-extrabold text-lg text-foreground flex items-center gap-2">
                <School className="h-5 w-5 text-primary" />
                <span>Affiliate Educational Institution</span>
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsAffiliateModalOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleAffiliateSchool} className="space-y-3.5">
              <div>
                <Label className="text-xs font-bold text-foreground">
                  School / College Name *
                </Label>
                <Input
                  required
                  placeholder="e.g. National Public School"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">District *</Label>
                  <Input
                    required
                    placeholder="e.g. Mysuru"
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Board</Label>
                  <select
                    value={newBoard}
                    onChange={(e) => setNewBoard(e.target.value as SchoolBoard)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                    <option value="IB">IB</option>
                    <option value="STATE_BOARD">State Board</option>
                  </select>
                </div>
              </div>

              <div>
                <Label className="text-xs font-bold text-foreground">
                  Sports Incharge / PE Coordinator
                </Label>
                <Input
                  placeholder="e.g. Prof. Arvind Sharma"
                  value={newIncharge}
                  onChange={(e) => setNewIncharge(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">
                    Official Email *
                  </Label>
                  <Input
                    required
                    type="email"
                    placeholder="sports@school.edu.in"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Phone</Label>
                  <Input
                    placeholder="+91 98450 00000"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Affiliation Code (Optional)</Label>
                  <Input
                    placeholder="Auto-generated if blank"
                    value={newAffiliationNo}
                    onChange={(e) => setNewAffiliationNo(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Sports Offered</Label>
                  <Input
                    placeholder="Badminton, Athletics"
                    value={newSportsOffered}
                    onChange={(e) => setNewSportsOffered(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
              </div>

              {/* Optional Admin Login Section */}
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <KeyRound className="h-4 w-4 text-primary" />
                    <Label className="text-xs font-bold text-foreground cursor-pointer">
                      Generate School Admin Portal Login
                    </Label>
                  </div>
                  <input
                    type="checkbox"
                    checked={createAdminLogin}
                    onChange={(e) => {
                      setCreateAdminLogin(e.target.checked);
                      if (e.target.checked && !adminEmail) {
                        handleAutoFillCredentials();
                      }
                    }}
                    className="h-4 w-4 rounded accent-primary cursor-pointer"
                  />
                </div>

                {createAdminLogin && (
                  <div className="space-y-3 pt-2 border-t border-primary/15">
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleAutoFillCredentials}
                        className="h-6 text-[11px] text-primary gap-1 px-2 hover:bg-primary/10"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>Auto-Fill Defaults</span>
                      </Button>
                    </div>

                    <div>
                      <Label className="text-[11px] font-bold text-muted-foreground">Admin Login Email</Label>
                      <Input
                        type="email"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="school.mysuru@axeplay.sports"
                        className="mt-1 h-9 rounded-xl font-mono text-xs"
                      />
                    </div>

                    <div>
                      <Label className="text-[11px] font-bold text-muted-foreground">Admin Password</Label>
                      <div className="relative mt-1">
                        <Input
                          type={showPassword ? "text" : "password"}
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder="••••••••"
                          className="h-9 rounded-xl font-mono text-xs pr-9"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAffiliateModalOpen(false)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createSchoolMutation.isPending}
                  className="rounded-xl font-bold gap-2"
                >
                  {createSchoolMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  <span>Affiliate School</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
