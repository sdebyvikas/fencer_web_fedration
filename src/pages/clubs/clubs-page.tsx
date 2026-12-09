// src/pages/clubs/clubs-page.tsx
import { useState } from "react";
import {
  GraduationCap,
  Search,
  Plus,
  MapPin,
  ShieldCheck,
  Loader2,
  Users,
  Edit2,
  Check,
  X,
  Building2,
  Phone,
  Mail,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth.store";
import {
  useClubsList,
  useCreateClub,
  useClubProfile,
  useUpdateClubProfile,
  type ClubItem,
} from "@/features/clubs";
import { useSports } from "@/features/sports";
import { useStatesList } from "@/features/players";

export default function ClubsPage() {
  const user = useAuthStore((state) => state.user);
  const isClubAdmin = user?.role === "CLUB_ADMIN";
  const isFederationAdmin =
    user?.role === "FEDERATION_ADMIN" || user?.role === "SUPER_ADMIN";

  // 1. Club Portal: Own profile query & mutation
  const { data: clubProfile, isLoading: isLoadingProfile } = useClubProfile(isClubAdmin);
  const updateProfileMutation = useUpdateClubProfile();

  // 2. Filter states
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState<string>("ALL");
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // 3. Clubs query (Federation Admin uses /federation/clubs cross-state, State Admin uses /state/clubs)
  const { data: clubsData, isLoading: isLoadingClubs } = useClubsList(
    {
      search: search || undefined,
      stateId: selectedState !== "ALL" ? selectedState : undefined,
    },
    !isClubAdmin,
    isFederationAdmin
  );
  const createClubMutation = useCreateClub();
  const { data: sportsData } = useSports({ limit: 50 });
  const sportsList = sportsData?.sports || [];
  const { data: statesData = [] } = useStatesList();

  // Edit Profile Form State (For Club Admin)
  const [editContactPerson, setEditContactPerson] = useState("");
  const [editAthleteCount, setEditAthleteCount] = useState<number>(0);

  // Affiliate New Club Form State (For State Admin)
  const [newSportId, setNewSportId] = useState("");
  const [newName, setNewName] = useState("");
  const [newDistrict, setNewDistrict] = useState("");
  const [newLicenseNo, setNewLicenseNo] = useState("");
  const [newContactPerson, setNewContactPerson] = useState("");

  const clubs: ClubItem[] = clubsData?.clubs || [];

  const filtered = clubs.filter((c) => {
    const matchesSearch =
      (c.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (c.district || "").toLowerCase().includes(search.toLowerCase()) ||
      (c.sportName || "").toLowerCase().includes(search.toLowerCase()) ||
      (c.licenseNo || "").toLowerCase().includes(search.toLowerCase());

    const matchesState =
      selectedState === "ALL" ||
      (c.state || "").toLowerCase() === selectedState.toLowerCase() ||
      (c as any).stateId === selectedState;

    return matchesSearch && matchesState;
  });

  const handleStartEditProfile = () => {
    if (clubProfile) {
      setEditContactPerson(clubProfile.contactPerson || "");
      setEditAthleteCount(clubProfile.athleteCount || 0);
      setIsEditingProfile(true);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfileMutation.mutateAsync({
        contactPerson: editContactPerson.trim(),
        athleteCount: Number(editAthleteCount) || 0,
      });
      toast.success("Club profile updated successfully!");
      setIsEditingProfile(false);
    } catch (err: any) {
      toast.error(err?.message || "Failed to update club profile");
    }
  };

  const handleAffiliateClub = async (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveSportId = newSportId || sportsList[0]?._id || sportsList[0]?.id || "";
    if (!newName.trim() || !newDistrict.trim() || !effectiveSportId) {
      toast.error("Please fill in required fields.");
      return;
    }

    const license =
      newLicenseNo.trim() ||
      `CLUB-${(user?.state || "KA").slice(0, 2).toUpperCase()}-${newDistrict.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    try {
      await createClubMutation.mutateAsync({
        sportId: effectiveSportId,
        name: newName.trim(),
        district: newDistrict.trim(),
        licenseNo: license,
        contactPerson: newContactPerson.trim() || `${newName} Head Coach`,
      });
      toast.success(`Affiliated club: ${newName}!`);
      setIsAffiliateModalOpen(false);
      setNewName("");
      setNewDistrict("");
      setNewLicenseNo("");
      setNewContactPerson("");
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.response?.data?.message ||
        "Failed to affiliate club";
      toast.error(msg);
    }
  };

  if (isClubAdmin) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
              <GraduationCap className="h-7 w-7 text-primary" />
              <span>My Club & Academy Workspace</span>
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Manage your academy roster, training facility profile, and athlete trainee records.
            </p>
          </div>

          {!isEditingProfile && (
            <Button
              onClick={handleStartEditProfile}
              className="rounded-xl gap-2 font-semibold shadow-xs cursor-pointer"
            >
              <Edit2 className="h-4 w-4" />
              <span>Edit Club Profile</span>
            </Button>
          )}
        </div>

        {isLoadingProfile ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : clubProfile ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 rounded-3xl border border-border/80 bg-card p-6 shadow-xs space-y-5">
              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <h3 className="font-extrabold text-base text-foreground">
                    Edit Club Information
                  </h3>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-foreground">
                      Contact Person & Head Coach
                    </Label>
                    <Input
                      value={editContactPerson}
                      onChange={(e) => setEditContactPerson(e.target.value)}
                      placeholder="e.g. David Coach"
                      className="h-10 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-foreground">
                      Active Trainees Count
                    </Label>
                    <Input
                      type="number"
                      min={0}
                      value={editAthleteCount}
                      onChange={(e) => setEditAthleteCount(Number(e.target.value))}
                      className="h-10 rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsEditingProfile(false)}
                      className="rounded-xl cursor-pointer"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={updateProfileMutation.isPending}
                      className="rounded-xl font-bold cursor-pointer"
                    >
                      {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-semibold text-primary">
                        {clubProfile.sportName || "Sports Discipline"}
                      </span>
                      <h2 className="text-xl font-extrabold text-foreground mt-0.5">
                        {clubProfile.name}
                      </h2>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        {clubProfile.district}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {clubProfile.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 space-y-1 text-xs">
                      <span className="text-muted-foreground font-medium">Official License:</span>
                      <p className="font-mono text-sm font-bold text-foreground">
                        {clubProfile.licenseNo}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 space-y-1 text-xs">
                      <span className="text-muted-foreground font-medium">Head Coordinator:</span>
                      <p className="font-bold text-sm text-foreground">
                        {clubProfile.contactPerson || "Head Coach"}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </Card>

            <Card className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 font-bold border border-purple-500/20">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Active Trainees</p>
                    <h3 className="text-2xl font-extrabold text-foreground">
                      {clubProfile.athleteCount || 0}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed pt-2">
                  Athletes actively training under your academy programs across district and state trial categories.
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Affiliated & Verified
                </span>
              </div>
            </Card>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
            <GraduationCap className="h-7 w-7 text-primary" />
            <span>Registered Clubs & Academies</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {isFederationAdmin
              ? "National Directory: View affiliated sports academies and clubs across all states."
              : "Official sports training academies, district affiliated clubs, and licensing records."}
          </p>
        </div>

        {!isFederationAdmin ? (
          <Button
            onClick={() => setIsAffiliateModalOpen(true)}
            className="rounded-xl gap-2 font-semibold shadow-xs cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Affiliate New Club</span>
          </Button>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
            <span>Federation View (All States)</span>
          </div>
        )}
      </div>

      {/* Filter Row: Search & State Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search clubs by academy name, district, or license..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 rounded-xl"
          />
        </div>

        {/* State Filter Dropdown (Active for Federation / Apex Admins) */}
        {statesData.length > 0 && (
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="h-10 px-3 rounded-xl border border-border bg-card text-foreground text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="ALL">All States ({clubs.length} Clubs)</option>
            {statesData.map((s: any) => (
              <option key={s._id || s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        )}

        <div className="text-xs text-muted-foreground font-medium ml-auto sm:ml-0">
          Showing <strong>{filtered.length}</strong> of <strong>{clubs.length}</strong> Clubs
        </div>
      </div>

      {isLoadingClubs ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center rounded-3xl border-dashed">
          <GraduationCap className="h-12 w-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-base font-bold text-foreground">No Clubs Found</h3>
          <p className="text-xs text-muted-foreground max-w-sm mt-1">
            {isFederationAdmin
              ? "No clubs registered matching the selected state or search filters."
              : "No affiliated clubs match your search. Click 'Affiliate New Club' to register one."}
          </p>
          {!isFederationAdmin && (
            <Button
              onClick={() => setIsAffiliateModalOpen(true)}
              variant="outline"
              className="mt-4 rounded-xl gap-2 font-bold cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Affiliate Club</span>
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((club) => (
            <Card
              key={club._id || club.id}
              className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold text-primary">{club.sportName || "Sport"}</span>
                    <h3 className="text-base font-bold text-foreground mt-0.5">{club.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {club.district}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {club.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/40 p-3 text-xs">
                  <span className="text-muted-foreground">
                    License: <strong className="text-foreground">{club.licenseNo}</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Active Trainees: <strong className="text-foreground">{club.athleteCount || 0}</strong>
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="text-muted-foreground font-medium flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Verified Facility
                </span>
                {club.contactPerson && (
                  <span className="text-muted-foreground">
                    Coach: <strong className="text-foreground">{club.contactPerson}</strong>
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Affiliate New Club Modal */}
      {isAffiliateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-extrabold text-lg text-foreground">
                Affiliate New Sports Club
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsAffiliateModalOpen(false)}
                className="rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleAffiliateClub} className="space-y-3.5">
              <div>
                <Label className="text-xs font-bold text-foreground">
                  Club / Academy Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  required
                  placeholder="e.g. Smashers Elite Academy"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">
                    District <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    required
                    placeholder="e.g. Bengaluru Urban"
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">
                    Sport Discipline <span className="text-destructive">*</span>
                  </Label>
                  <select
                    value={newSportId || (sportsList[0]?._id || sportsList[0]?.id || "")}
                    onChange={(e) => setNewSportId(e.target.value)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    {sportsList.map((s: any) => (
                      <option key={s._id || s.id} value={s._id || s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label className="text-xs font-bold text-foreground">
                  Head Coach / Coordinator
                </Label>
                <Input
                  placeholder="e.g. David Coach"
                  value={newContactPerson}
                  onChange={(e) => setNewContactPerson(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div>
                <Label className="text-xs font-bold text-foreground">
                  License Number (Optional - Auto Generated if blank)
                </Label>
                <Input
                  placeholder="e.g. CLUB-KA-BLR-042"
                  value={newLicenseNo}
                  onChange={(e) => setNewLicenseNo(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAffiliateModalOpen(false)}
                  className="rounded-xl cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createClubMutation.isPending}
                  className="rounded-xl font-bold cursor-pointer"
                >
                  {createClubMutation.isPending ? "Affiliating..." : "Save Club"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

