// src/features/camps/components/create-camp-wizard-modal.tsx
import { useState } from "react";
import {
  X,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Calendar,
  MapPin,
  Users,
  UserCheck,
  CheckCircle2,
  Plus,
  Zap,
  Trash2,
  Search,
  Award,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useCampsData } from "../camps.store";
import { AddCoachModal } from "./add-coach-modal";
import type { CampCategory, Coach } from "../camps.types";
import { cn } from "@/lib/utils";

interface CreateCampWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCampCreated?: () => void;
}

const CAMP_CATEGORIES: { key: CampCategory; label: string; desc: string }[] = [
  {
    key: "FITNESS_ASSESSMENT",
    label: "Battery Fitness Assessment",
    desc: "Endurance, agility, speed, and physical benchmark testing",
  },
  {
    key: "SELECTION_CAMP",
    label: "State Selection Trials",
    desc: "Trials & selection for state squad and national championship",
  },
  // {
  //   key: "HIGH_PERFORMANCE_TRAINING",
  //   label: "High Performance Conditioning",
  //   desc: "Intensive conditioning camp for shortlisted state athletes",
  // },
  // {
  //   key: "SKILL_DEVELOPMENT",
  //   label: "Technical & Skill Assessment",
  //   desc: "Form, biomechanics, and technical evaluation",
  // },
  // {
  //   key: "PRE_NATIONAL_CAMP",
  //   label: "Pre-National Camp",
  //   desc: "Final tuning & team coordination before national tournament",
  // },
];

const AGE_GROUPS = [
  "All Age Groups (Open)",
  "Under-14 (Sub-Junior)",
  "Under-17 (Junior)",
  "Under-19 (Youth)",
  "Senior (19+ Years)",
];

const STATE_DISTRICTS_MAP: Record<string, string[]> = {
  Maharashtra: [
    "Pune",
    "Mumbai City",
    "Mumbai Suburban",
    "Thane",
    "Nagpur",
    "Nashik",
    "Kolhapur",
    "Chhatrapati Sambhajinagar",
    "Solapur",
    "Satara",
    "Sangli",
    "Ahmednagar",
    "Amravati",
    "Nanded",
    "Jalgaon",
    "Akola",
    "Latur",
    "Dhule",
    "Palghar",
    "Raigad",
    "Ratnagiri",
    "Sindhudurg",
    "Chandrapur",
    "Yavatmal",
    "Bhandara",
    "Gondia",
    "Gadchiroli",
    "Wardha",
    "Buldhana",
    "Washim",
    "Jalna",
    "Beed",
    "Parbhani",
    "Hingoli",
    "Dharashiv",
    "Nandurbar",
  ],
  Karnataka: [
    "Bengaluru Urban",
    "Bengaluru Rural",
    "Mysuru",
    "Mangaluru (Dakshina Kannada)",
    "Belagavi",
    "Hubballi-Dharwad",
    "Kalaburagi",
    "Ballari",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
    "Davanagere",
    "Vijayapura",
    "Bidar",
    "Raichur",
    "Kolar",
    "Hassan",
    "Mandya",
    "Chikkamagaluru",
  ],
  Haryana: [
    "Gurugram",
    "Faridabad",
    "Sonipat",
    "Panipat",
    "Rohtak",
    "Hisar",
    "Karnal",
    "Panchkula",
    "Ambala",
    "Yamunanagar",
    "Kurukshetra",
    "Jhajjar",
    "Rewari",
    "Bhiwani",
    "Sirsa",
    "Jind",
  ],
  Delhi: [
    "Central Delhi",
    "East Delhi",
    "New Delhi",
    "North Delhi",
    "North East Delhi",
    "North West Delhi",
    "South Delhi",
    "South East Delhi",
    "South West Delhi",
    "West Delhi",
    "Shahdara",
  ],
  Gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Bhavnagar",
    "Jamnagar",
    "Gandhinagar",
    "Junagadh",
    "Anand",
    "Navsari",
    "Mehsana",
    "Bharuch",
  ],
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Tiruchirappalli",
    "Salem",
    "Tirunelveli",
    "Erode",
    "Vellore",
    "Thoothukudi",
    "Thanjavur",
    "Kanchipuram",
  ],
  "Uttar Pradesh": [
    "Lucknow",
    "Kanpur",
    "Varanasi",
    "Noida (Gautam Buddha Nagar)",
    "Ghaziabad",
    "Agra",
    "Prayagraj",
    "Meerut",
    "Bareilly",
    "Aligarh",
    "Gorakhpur",
    "Ayodhya",
  ],
  Rajasthan: [
    "Jaipur",
    "Jodhpur",
    "Udaipur",
    "Kota",
    "Ajmer",
    "Bikaner",
    "Bhilwara",
    "Alwar",
    "Sikar",
    "Pali",
  ],
  Punjab: [
    "Ludhiana",
    "Amritsar",
    "Jalandhar",
    "Patiala",
    "Bathinda",
    "SAS Nagar (Mohali)",
    "Hoshiarpur",
  ],
};

const DEFAULT_DISTRICTS = [
  "Pune",
  "Mumbai City",
  "Mumbai Suburban",
  "Thane",
  "Nagpur",
  "Nashik",
  "Kolhapur",
  "Chhatrapati Sambhajinagar",
  "Solapur",
  "Satara",
  "Sangli",
];

export function CreateCampWizardModal({
  isOpen,
  onClose,
  onCampCreated,
}: CreateCampWizardModalProps) {
  const { coaches, playersPool, createCamp } = useCampsData();
  const user = useAuthStore((state) => state.user);
  const stateAssociation =
    user?.stateAssociationName ||
    (user?.state ? `${user.state} State Association` : "State Association");
  const userState = user?.state || "Maharashtra";
  const availableDistricts =
    STATE_DISTRICTS_MAP[userState] || DEFAULT_DISTRICTS;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Camp Details
  const [campDetails, setCampDetails] = useState({
    name: "",
    sport: "State Battery & Performance Assessment",
    category: "FITNESS_ASSESSMENT" as CampCategory,
    ageGroup: AGE_GROUPS[0],
    venue: "",
    city: "",
    state: userState,
    startDate: "",
    endDate: "",
    description: "",
    maxCapacity: 25,
  });

  // Step 2: Player Selection
  const [selectedPlayerIds, setSelectedPlayerIds] = useState<string[]>([]);
  const [playerSearch, setPlayerSearch] = useState("");

  // Step 3: Coach Assignment
  const [selectedCoachIds, setSelectedCoachIds] = useState<string[]>([]);
  // Mapping: coachId -> array of playerIds
  const [coachPlayerMap, setCoachPlayerMap] = useState<
    Record<string, string[]>
  >({});
  const [coachRoleMap, setCoachRoleMap] = useState<Record<string, string>>({});
  const [mappingTab, setMappingTab] = useState<"ATHLETES" | "BATCHES">(
    "ATHLETES",
  );
  const [mappingSearch, setMappingSearch] = useState("");
  const [mappingFilter, setMappingFilter] = useState<
    "ALL" | "UNASSIGNED" | "ASSIGNED"
  >("ALL");

  const [expandedCoachIds, setExpandedCoachIds] = useState<string[]>([]);

  const handleToggleExpandCoach = (cId: string) => {
    setExpandedCoachIds((prev) =>
      prev.includes(cId) ? prev.filter((id) => id !== cId) : [...prev, cId],
    );
  };

  // Inline Add Coach Modal
  const [isInlineCoachModalOpen, setIsInlineCoachModalOpen] = useState(false);

  if (!isOpen) return null;

  // Auto-fill sample dates on initial open
  const handleSetDefaults = () => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const inTwoWeeks = new Date(today.getTime() + 17 * 24 * 60 * 60 * 1000);

    setCampDetails((prev) => ({
      ...prev,
      startDate: prev.startDate || nextWeek.toISOString().split("T")[0],
      endDate: prev.endDate || inTwoWeeks.toISOString().split("T")[0],
    }));
  };

  // Step 2 Filtered Players
  const filteredPlayers = playersPool.filter((p) => {
    const term = playerSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) ||
      p.club.toLowerCase().includes(term) ||
      p.district.toLowerCase().includes(term)
    );
  });

  // Toggle Player in Step 2
  const handleTogglePlayer = (id: string) => {
    setSelectedPlayerIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        // Also remove from mapping if removed from pool
        const newMap = { ...coachPlayerMap };
        Object.keys(newMap).forEach((cId) => {
          newMap[cId] = newMap[cId].filter((pid) => pid !== id);
        });
        setCoachPlayerMap(newMap);
        return prev.filter((p) => p !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSelectAllPlayers = () => {
    if (selectedPlayerIds.length === filteredPlayers.length) {
      setSelectedPlayerIds([]);
      setCoachPlayerMap({});
    } else {
      setSelectedPlayerIds(filteredPlayers.map((p) => p.id));
    }
  };

  // Step 3: Toggle Coach
  const handleToggleCoach = (coachId: string) => {
    setSelectedCoachIds((prev) => {
      const exists = prev.includes(coachId);
      if (exists) {
        const next = prev.filter((id) => id !== coachId);
        const nextMap = { ...coachPlayerMap };
        delete nextMap[coachId];
        setCoachPlayerMap(nextMap);
        return next;
      } else {
        const next = [...prev, coachId];
        setCoachPlayerMap((prevMap) => ({ ...prevMap, [coachId]: [] }));
        setCoachRoleMap((prevRoles) => ({
          ...prevRoles,
          [coachId]: "Evaluator & Lead Coach",
        }));
        return next;
      }
    });
  };

  // Step 3: Auto-distribute evenly across coaches
  const handleAutoDistribute = () => {
    if (selectedCoachIds.length === 0) {
      toast.error("Please select at least 1 coach first");
      return;
    }
    if (selectedPlayerIds.length === 0) {
      toast.error("No players selected to distribute");
      return;
    }

    const newMap: Record<string, string[]> = {};
    selectedCoachIds.forEach((cId) => {
      newMap[cId] = [];
    });

    selectedPlayerIds.forEach((pId, idx) => {
      const targetCoachId = selectedCoachIds[idx % selectedCoachIds.length];
      newMap[targetCoachId].push(pId);
    });

    setCoachPlayerMap(newMap);
    toast.success(
      `Distributed ${selectedPlayerIds.length} players evenly among ${selectedCoachIds.length} coaches!`,
    );
  };

  // Step 3: Auto-distribute ONLY unassigned players
  const handleAutoDistributeRemaining = () => {
    if (selectedCoachIds.length === 0) return;
    const assignedSoFar = Object.values(coachPlayerMap).flat();
    const unassigned = selectedPlayerIds.filter(
      (pId) => !assignedSoFar.includes(pId),
    );
    if (unassigned.length === 0) return;

    const newMap: Record<string, string[]> = { ...coachPlayerMap };
    selectedCoachIds.forEach((cId) => {
      newMap[cId] = [...(newMap[cId] || [])];
    });

    unassigned.forEach((pId, idx) => {
      const targetCoachId = selectedCoachIds[idx % selectedCoachIds.length];
      newMap[targetCoachId].push(pId);
    });

    setCoachPlayerMap(newMap);
  };

  // Step 3: Reset all coach assignments
  const handleResetAssignments = () => {
    const blank: Record<string, string[]> = {};
    selectedCoachIds.forEach((cId) => {
      blank[cId] = [];
    });
    setCoachPlayerMap(blank);
    toast.info("Cleared all coach assignments");
  };

  // Step 3: Get assigned coach ID for a player
  const getAssignedCoachId = (playerId: string): string => {
    for (const cId of selectedCoachIds) {
      if (coachPlayerMap[cId]?.includes(playerId)) {
        return cId;
      }
    }
    return "";
  };

  // Assign individual player to coach
  const handleAssignPlayerToCoach = (playerId: string, coachId: string) => {
    setCoachPlayerMap((prev) => {
      const updated: Record<string, string[]> = {};
      selectedCoachIds.forEach((cId) => {
        updated[cId] = (prev[cId] || []).filter((id) => id !== playerId);
      });
      if (coachId) {
        updated[coachId] = [...(updated[coachId] || []), playerId];
      }
      return updated;
    });
  };

  // Validation before next step
  const handleNextStep = () => {
    if (step === 1) {
      if (!campDetails.name.trim()) {
        toast.error("Please enter a camp title");
        return;
      }
      if (!campDetails.city.trim()) {
        toast.error("Please specify the district / city location");
        return;
      }
      if (!campDetails.startDate || !campDetails.endDate) {
        toast.error("Please select valid start and end dates");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (selectedPlayerIds.length === 0) {
        toast.error("Please select at least 1 athlete for this camp");
        return;
      }
      // If no coaches selected yet, auto-select first coach by default
      if (selectedCoachIds.length === 0 && coaches.length > 0) {
        setSelectedCoachIds([coaches[0].id]);
        setCoachPlayerMap({ [coaches[0].id]: [] });
      }
      setStep(3);
    } else if (step === 3) {
      if (selectedCoachIds.length === 0) {
        toast.error("Please select at least one coach");
        return;
      }
      // If some players are still unassigned, distribute only remaining unassigned athletes
      const assignedCount = Object.values(coachPlayerMap).flat().length;
      if (assignedCount < selectedPlayerIds.length) {
        handleAutoDistributeRemaining();
        toast.info(
          "Remaining unassigned athletes were evenly distributed among coaches.",
        );
      }
      setExpandedCoachIds([...selectedCoachIds]);
      setStep(4);
    }
  };

  // Step 4: Final Submit
  const handlePublishCamp = () => {
    try {
      const coachAssignments = selectedCoachIds.map((cId) => ({
        coachId: cId,
        assignedRole: coachRoleMap[cId] || "Coach",
        playerIds: coachPlayerMap[cId] || [],
      }));

      createCamp({
        name: campDetails.name,
        sport: campDetails.sport,
        category: campDetails.category,
        venue: campDetails.venue || `${campDetails.city} Sports Complex`,
        city: campDetails.city,
        state: campDetails.state,
        startDate: campDetails.startDate,
        endDate: campDetails.endDate,
        description:
          campDetails.description ||
          `State ${campDetails.sport} camp organized by ${campDetails.state} State Association.`,
        maxCapacity:
          Number(campDetails.maxCapacity) || selectedPlayerIds.length,
        playerIds: selectedPlayerIds,
        coachAssignments,
      });

      toast.success("Camp Event published successfully!");
      if (onCampCreated) onCampCreated();
      onClose();
    } catch (err) {
      toast.error("Failed to publish camp event");
    }
  };

  // Assigned players calculation
  const allAssignedPlayerIds = Object.values(coachPlayerMap).flat();
  const unassignedCount =
    selectedPlayerIds.length - allAssignedPlayerIds.length;

  const unassignedPlayerObjects = playersPool.filter(
    (p) =>
      selectedPlayerIds.includes(p.id) && !allAssignedPlayerIds.includes(p.id),
  );

  const mappingAthletes = selectedPlayerIds
    .map((pId) => playersPool.find((p) => p.id === pId))
    .filter((p): p is (typeof playersPool)[0] => !!p)
    .filter((p) => {
      const term = mappingSearch.toLowerCase();
      const matchesSearch =
        p.name.toLowerCase().includes(term) ||
        p.club.toLowerCase().includes(term) ||
        p.district.toLowerCase().includes(term);

      if (!matchesSearch) return false;

      const assignedCoachId = getAssignedCoachId(p.id);
      if (mappingFilter === "UNASSIGNED") return !assignedCoachId;
      if (mappingFilter === "ASSIGNED") return !!assignedCoachId;
      return true;
    });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative flex h-[90vh] max-h-[850px] w-full max-w-4xl flex-col rounded-2xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/80 px-6 py-4 bg-muted/20 shrink-0">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                Create State Training & Selection Camp
              </h2>
              <p className="text-xs text-muted-foreground">
                Setup camp, invite registered athletes, and map coaches to
                batches
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div className="grid grid-cols-4 border-b border-border/70 bg-card px-6 py-3 text-xs font-semibold shrink-0 gap-2">
          {[
            { num: 1, title: "1. Camp Info" },
            { num: 2, title: `2. Athletes (${selectedPlayerIds.length})` },
            { num: 3, title: `3. Coach Mapping (${selectedCoachIds.length})` },
            { num: 4, title: "4. Review & Publish" },
          ].map((st) => (
            <div
              key={st.num}
              className={cn(
                "flex items-center gap-2 rounded-xl px-2.5 py-1.5 transition-all text-center justify-center",
                step === st.num
                  ? "bg-primary text-primary-foreground font-bold shadow-xs"
                  : step > st.num
                    ? "text-primary bg-primary/10 font-semibold"
                    : "text-muted-foreground bg-muted/40",
              )}
            >
              <span className="truncate">{st.title}</span>
            </div>
          ))}
        </div>

        {/* Wizard Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* ================= STEP 1: EVENT DETAILS ================= */}
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Camp Event Title */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">
                  Camp Event Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="e.g. Battery Fitness Assessment Camp 2026"
                  value={campDetails.name}
                  onChange={(e) =>
                    setCampDetails({ ...campDetails, name: e.target.value })
                  }
                  className="rounded-xl text-sm"
                  autoFocus
                />
              </div>

              {/* Category & Assessment Objective Picker */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold">
                  Camp Objective & Test Type
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CAMP_CATEGORIES.map((cat) => (
                    <div
                      key={cat.key}
                      onClick={() =>
                        setCampDetails({ ...campDetails, category: cat.key })
                      }
                      className={cn(
                        "cursor-pointer rounded-xl border p-3 text-left transition-all",
                        campDetails.category === cat.key
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-2xs"
                          : "border-border hover:bg-muted/40",
                      )}
                    >
                      <p className="text-xs font-bold text-foreground">
                        {cat.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {cat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location & Jurisdiction & Capacity */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">
                    State Jurisdiction
                  </Label>
                  <div className="flex h-10 items-center justify-between rounded-xl border border-border/80 bg-muted/40 px-3 text-xs">
                    <span className="font-bold text-foreground truncate">
                      {userState} State
                    </span>
                    <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md shrink-0">
                      Linked
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">
                    District <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <select
                      value={campDetails.city}
                      onChange={(e) =>
                        setCampDetails({ ...campDetails, city: e.target.value })
                      }
                      className="w-full h-10 rounded-xl border border-input bg-background pl-9 pr-8 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                    >
                      <option value="">Select District...</option>
                      {availableDistricts.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">
                    Max Capacity (Athletes)
                  </Label>
                  <Input
                    type="number"
                    min={4}
                    max={200}
                    value={campDetails.maxCapacity}
                    onChange={(e) =>
                      setCampDetails({
                        ...campDetails,
                        maxCapacity: Number(e.target.value),
                      })
                    }
                    className="rounded-xl"
                  />
                </div>
              </div>

              {/* Start & End Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">
                    Camp Start Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="date"
                      value={campDetails.startDate}
                      onChange={(e) =>
                        setCampDetails({
                          ...campDetails,
                          startDate: e.target.value,
                        })
                      }
                      className="rounded-xl pl-9"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">
                    Camp End Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="date"
                      value={campDetails.endDate}
                      onChange={(e) =>
                        setCampDetails({
                          ...campDetails,
                          endDate: e.target.value,
                        })
                      }
                      className="rounded-xl pl-9"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">
                  Camp Instructions / Battery Test Guidelines
                </Label>
                <textarea
                  rows={3}
                  placeholder="Key test protocols (e.g. 30m sprint, beep test, pull-ups), reporting times, kit requirements..."
                  value={campDetails.description}
                  onChange={(e) =>
                    setCampDetails({
                      ...campDetails,
                      description: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-input bg-background p-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>
            </div>
          )}

          {/* ================= STEP 2: PLAYER SELECTION ================= */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Search player, club, or district..."
                    value={playerSearch}
                    onChange={(e) => setPlayerSearch(e.target.value)}
                    className="pl-8 rounded-xl text-xs"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAllPlayers}
                    className="rounded-xl text-xs"
                  >
                    {selectedPlayerIds.length === filteredPlayers.length
                      ? "Deselect All"
                      : "Select All Players"}
                  </Button>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    {selectedPlayerIds.length} Selected
                  </span>
                </div>
              </div>

              {/* Players Table / List */}
              <div className="rounded-xl border border-border/80 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-bold border-b border-border/70">
                    <tr>
                      <th className="p-3 w-10">
                        <input
                          type="checkbox"
                          checked={
                            selectedPlayerIds.length ===
                              filteredPlayers.length &&
                            filteredPlayers.length > 0
                          }
                          onChange={handleSelectAllPlayers}
                          className="rounded"
                        />
                      </th>
                      <th className="p-3">Athlete Name</th>
                      <th className="p-3">District / City</th>
                      <th className="p-3">Club</th>
                      <th className="p-3">Age / Gender</th>
                      <th className="p-3 text-right">State Rank</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filteredPlayers.map((player) => {
                      const isSelected = selectedPlayerIds.includes(player.id);
                      return (
                        <tr
                          key={player.id}
                          onClick={() => handleTogglePlayer(player.id)}
                          className={cn(
                            "cursor-pointer transition-colors hover:bg-muted/40",
                            isSelected && "bg-primary/5 font-medium",
                          )}
                        >
                          <td className="p-3">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {}}
                              className="rounded"
                            />
                          </td>
                          <td className="p-3 font-bold text-foreground">
                            {player.name}
                          </td>
                          <td className="p-3 text-muted-foreground">
                            {player.district}
                          </td>
                          <td className="p-3 text-muted-foreground">
                            {player.club}
                          </td>
                          <td className="p-3 text-muted-foreground">
                            {player.age} yrs • {player.gender}
                          </td>
                          <td className="p-3 text-right font-bold text-primary">
                            #{player.ranking || "-"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= STEP 3: COACH MAPPING ================= */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Top Controls & Summary Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <div>
                  <h4 className="text-xs font-bold text-foreground">
                    Assign Coaches & Map Player Batches
                  </h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Selected Athletes:{" "}
                    <b className="text-foreground">
                      {selectedPlayerIds.length}
                    </b>{" "}
                    • Assigned:{" "}
                    <b className="text-emerald-600 dark:text-emerald-400">
                      {allAssignedPlayerIds.length}
                    </b>{" "}
                    • Unassigned:{" "}
                    <b
                      className={cn(
                        unassignedCount > 0
                          ? "text-amber-500 font-bold"
                          : "text-emerald-600 font-bold",
                      )}
                    >
                      {unassignedCount}
                    </b>
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAutoDistribute}
                    className="rounded-xl gap-1.5 text-xs font-bold border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
                  >
                    <span>Auto-Distribute Evenly</span>
                  </Button>

                  {allAssignedPlayerIds.length > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleResetAssignments}
                      className="rounded-xl text-xs font-semibold text-muted-foreground hover:text-destructive cursor-pointer"
                    >
                      <span>Reset All</span>
                    </Button>
                  )}

                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setIsInlineCoachModalOpen(true)}
                    className="rounded-xl gap-1.5 text-xs font-bold cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>+ Add New Coach</span>
                  </Button>
                </div>
              </div>

              {/* 1. Coach Selection Cards */}
              <div>
                <Label className="text-xs font-semibold mb-2 block">
                  1. Select Coaches Participating in this Camp:
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                  {coaches.map((c) => {
                    const isSelected = selectedCoachIds.includes(c.id);
                    return (
                      <div
                        key={c.id}
                        onClick={() => handleToggleCoach(c.id)}
                        className={cn(
                          "cursor-pointer rounded-xl border p-3 transition-all",
                          isSelected
                            ? "border-primary bg-primary/10 ring-2 ring-primary/20 font-bold"
                            : "border-border hover:bg-muted/40 text-muted-foreground",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <p className="truncate text-xs text-foreground font-bold">
                            {c.name}
                          </p>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className="rounded cursor-pointer"
                          />
                        </div>
                        <p className="text-[10px] text-primary truncate mt-0.5">
                          {c.specialization}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Manual Assignment & Batch Management */}
              {selectedCoachIds.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-8 text-center text-xs text-muted-foreground">
                  Please select at least 1 coach above to assign athletes to
                  batches.
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Switcher & Search Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-3">
                    {/* View Switcher Tabs */}
                    <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setMappingTab("ATHLETES")}
                        className={cn(
                          "rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
                          mappingTab === "ATHLETES"
                            ? "bg-card text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        📋 Manual Athlete Roster ({selectedPlayerIds.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setMappingTab("BATCHES")}
                        className={cn(
                          "rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
                          mappingTab === "BATCHES"
                            ? "bg-card text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        Coach Squad Batches ({selectedCoachIds.length})
                      </button>
                    </div>

                    {/* Search & Status Filters */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="relative">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search athlete..."
                          value={mappingSearch}
                          onChange={(e) => setMappingSearch(e.target.value)}
                          className="h-8 w-44 rounded-xl pl-8 text-xs"
                        />
                      </div>

                      {mappingTab === "ATHLETES" && (
                        <div className="flex items-center gap-1">
                          {(["ALL", "UNASSIGNED", "ASSIGNED"] as const).map(
                            (filter) => (
                              <button
                                key={filter}
                                type="button"
                                onClick={() => setMappingFilter(filter)}
                                className={cn(
                                  "rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer",
                                  mappingFilter === filter
                                    ? "bg-primary text-primary-foreground font-bold"
                                    : "bg-muted/50 text-muted-foreground hover:text-foreground",
                                )}
                              >
                                {filter === "ALL"
                                  ? "All"
                                  : filter === "UNASSIGNED"
                                    ? `Unassigned (${unassignedCount})`
                                    : `Assigned (${allAssignedPlayerIds.length})`}
                              </button>
                            ),
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* TAB 1: MANUAL ATHLETE ROSTER TABLE WITH COACH DROPDOWNS */}
                  {mappingTab === "ATHLETES" && (
                    <div className="rounded-xl border border-border/80 overflow-hidden bg-card">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-muted/50 text-muted-foreground font-bold border-b border-border/70">
                          <tr>
                            <th className="p-3">Athlete Name</th>
                            <th className="p-3">District / Club</th>
                            <th className="p-3">Age & Gender</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 text-right">Assign to Coach</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60">
                          {mappingAthletes.length === 0 ? (
                            <tr>
                              <td
                                colSpan={5}
                                className="p-6 text-center text-muted-foreground"
                              >
                                No athletes found matching the filter criteria.
                              </td>
                            </tr>
                          ) : (
                            mappingAthletes.map((player) => {
                              const assignedCoachId = getAssignedCoachId(
                                player.id,
                              );
                              const assignedCoachObj = coaches.find(
                                (c) => c.id === assignedCoachId,
                              );

                              return (
                                <tr
                                  key={player.id}
                                  className={cn(
                                    "transition-colors hover:bg-muted/40",
                                    assignedCoachId
                                      ? "bg-card"
                                      : "bg-amber-500/5",
                                  )}
                                >
                                  <td className="p-3 font-bold text-foreground">
                                    {player.name}
                                  </td>
                                  <td className="p-3 text-muted-foreground">
                                    {player.district} • {player.club}
                                  </td>
                                  <td className="p-3 text-muted-foreground">
                                    {player.age} yrs • {player.gender}
                                  </td>
                                  <td className="p-3">
                                    {assignedCoachId ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                        ● Assigned:{" "}
                                        {assignedCoachObj?.name.split(" ")[0]}
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                                        ○ Unassigned
                                      </span>
                                    )}
                                  </td>
                                  <td className="p-3 text-right">
                                    <select
                                      value={assignedCoachId}
                                      onChange={(e) =>
                                        handleAssignPlayerToCoach(
                                          player.id,
                                          e.target.value,
                                        )
                                      }
                                      className={cn(
                                        "h-8 rounded-lg border text-xs font-semibold px-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer min-w-[170px]",
                                        assignedCoachId
                                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
                                          : "bg-background text-foreground border-border",
                                      )}
                                    >
                                      <option value="">
                                        -- Select Coach --
                                      </option>
                                      {selectedCoachIds.map((cId) => {
                                        const c = coaches.find(
                                          (item) => item.id === cId,
                                        );
                                        return (
                                          <option key={cId} value={cId}>
                                            {c?.name}
                                          </option>
                                        );
                                      })}
                                    </select>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* TAB 2: COACH BATCH SQUADS CARDS */}
                  {mappingTab === "BATCHES" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedCoachIds.map((coachId) => {
                        const coachObj = coaches.find((c) => c.id === coachId);
                        const assignedPIds = coachPlayerMap[coachId] || [];

                        return (
                          <Card
                            key={coachId}
                            className="rounded-2xl border border-border/80 bg-card p-4 shadow-xs space-y-3"
                          >
                            <div className="flex items-start justify-between border-b border-border/60 pb-3">
                              <div>
                                <h4 className="text-xs font-bold text-foreground">
                                  {coachObj?.name || "Coach"}
                                </h4>
                                <p className="text-[10px] text-primary font-medium">
                                  {coachObj?.specialization}
                                </p>
                              </div>
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                                {assignedPIds.length} Athletes Assigned
                              </span>
                            </div>

                            {/* Players List under this Coach */}
                            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                              {assignedPIds.length === 0 ? (
                                <p className="text-[11px] text-muted-foreground italic py-3 text-center">
                                  No athletes assigned yet. Pick from the
                                  dropdown below or switch to the Manual Roster
                                  tab.
                                </p>
                              ) : (
                                assignedPIds.map((pId) => {
                                  const p = playersPool.find(
                                    (item) => item.id === pId,
                                  );
                                  return (
                                    <div
                                      key={pId}
                                      className="flex items-center justify-between rounded-lg bg-muted/50 px-2.5 py-1.5 text-xs"
                                    >
                                      <div className="truncate">
                                        <span className="font-semibold text-foreground">
                                          {p?.name || pId}
                                        </span>
                                        <span className="text-[10px] text-muted-foreground ml-2">
                                          ({p?.district || p?.club || "Club"})
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleAssignPlayerToCoach(pId, "")
                                        }
                                        className="text-muted-foreground hover:text-destructive text-xs cursor-pointer p-0.5"
                                        title="Unassign"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  );
                                })
                              )}
                            </div>

                            {/* Quick Add Unassigned Player to this Coach */}
                            {unassignedPlayerObjects.length > 0 && (
                              <div className="pt-2 border-t border-border/50">
                                <select
                                  value=""
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      handleAssignPlayerToCoach(
                                        e.target.value,
                                        coachId,
                                      );
                                    }
                                  }}
                                  className="w-full h-8 rounded-lg border border-dashed border-primary/40 bg-primary/5 px-2.5 text-xs font-semibold text-primary focus:outline-none cursor-pointer"
                                >
                                  <option value="">
                                    + Manually Add Athlete to{" "}
                                    {coachObj?.name.split(" ")[0]}...
                                  </option>
                                  {unassignedPlayerObjects.map((p) => (
                                    <option key={p.id} value={p.id}>
                                      {p.name} ({p.district})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            )}
                          </Card>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ================= STEP 4: REVIEW & PUBLISH ================= */}
          {step === 4 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">
                    {campDetails.name}
                  </h3>
                  <span className="rounded-full bg-primary text-primary-foreground px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    {campDetails.category.replace("_", " ")}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-2 text-muted-foreground">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-foreground">
                      Location
                    </span>
                    {campDetails.city}, {campDetails.state}
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-foreground">
                      Dates
                    </span>
                    {campDetails.startDate} to {campDetails.endDate}
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-foreground">
                      Athletes
                    </span>
                    {selectedPlayerIds.length} Players Enrolled
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-foreground">
                      Coaches
                    </span>
                    {selectedCoachIds.length} Coaches On-board
                  </div>
                </div>
              </div>

              {/* Batch Mapping Summary with Collapsible FAQ-style breakdown */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-foreground">
                    Coach Batches & Assigned Athletes ({selectedCoachIds.length}{" "}
                    Squads)
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      if (expandedCoachIds.length === selectedCoachIds.length) {
                        setExpandedCoachIds([]);
                      } else {
                        setExpandedCoachIds([...selectedCoachIds]);
                      }
                    }}
                    className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    {expandedCoachIds.length === selectedCoachIds.length
                      ? "Collapse All"
                      : "Expand All"}
                  </button>
                </div>

                <div className="space-y-2.5">
                  {selectedCoachIds.map((cId) => {
                    const c = coaches.find((item) => item.id === cId);
                    const pIds = coachPlayerMap[cId] || [];
                    const isExpanded = expandedCoachIds.includes(cId);

                    return (
                      <div
                        key={cId}
                        className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-2xs transition-all hover:border-primary/40"
                      >
                        {/* Header Row (Clickable Accordion Trigger) */}
                        <button
                          type="button"
                          onClick={() => handleToggleExpandCoach(cId)}
                          className="w-full flex items-center justify-between p-3.5 text-left bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-xs">
                              {c?.name.charAt(0) || "C"}
                            </div>
                            <div className="truncate">
                              <p className="font-bold text-xs text-foreground truncate">
                                {c?.name}
                              </p>
                              <p className="text-[10px] text-primary font-medium truncate">
                                {c?.specialization}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                              {pIds.length} Athletes
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-muted-foreground transition-transform duration-200",
                                isExpanded && "rotate-180 text-primary",
                              )}
                            />
                          </div>
                        </button>

                        {/* Expanded Athletes List (FAQ Style) */}
                        {isExpanded && (
                          <div className="border-t border-border/60 p-3 bg-card space-y-2 animate-in fade-in duration-200">
                            {pIds.length === 0 ? (
                              <p className="text-xs text-muted-foreground italic py-2 text-center">
                                No athletes assigned to this coach batch.
                              </p>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {pIds.map((pid, idx) => {
                                  const player = playersPool.find(
                                    (p) => p.id === pid,
                                  );
                                  return (
                                    <div
                                      key={pid}
                                      className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2 text-xs border border-border/40"
                                    >
                                      <div className="flex items-center gap-2 min-w-0">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
                                          {idx + 1}
                                        </span>
                                        <div className="truncate">
                                          <p className="font-bold text-foreground truncate">
                                            {player?.name || pid}
                                          </p>
                                          <p className="text-[10px] text-muted-foreground truncate">
                                            {player?.district ||
                                              player?.club ||
                                              "Club"}
                                          </p>
                                        </div>
                                      </div>

                                      <div className="text-right shrink-0 pl-2">
                                        <span className="text-[10px] font-bold text-primary">
                                          Rank #{player?.ranking || "-"}
                                        </span>
                                        <p className="text-[10px] text-muted-foreground">
                                          {player?.age}y • {player?.gender}
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="flex items-center justify-between border-t border-border/80 px-6 py-4 bg-muted/10 shrink-0">
          <Button
            type="button"
            variant="outline"
            disabled={step === 1}
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as any) : s))}
            className="rounded-xl gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="rounded-xl text-xs font-semibold cursor-pointer"
            >
              Cancel
            </Button>

            {step < 4 ? (
              <Button
                type="button"
                onClick={handleNextStep}
                className="rounded-xl gap-1.5 text-xs font-bold cursor-pointer"
              >
                <span>Continue</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handlePublishCamp}
                className="rounded-xl gap-1.5 text-xs font-bold bg-primary text-primary-foreground shadow-sm cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Publish Camp Event</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Inline Add Coach Modal */}
      <AddCoachModal
        isOpen={isInlineCoachModalOpen}
        onClose={() => setIsInlineCoachModalOpen(false)}
        onCoachCreated={(newCoach: Coach) => {
          setSelectedCoachIds((prev) => [...prev, newCoach.id]);
          setCoachPlayerMap((prev) => ({ ...prev, [newCoach.id]: [] }));
          setCoachRoleMap((prev) => ({
            ...prev,
            [newCoach.id]: "Lead Evaluator",
          }));
        }}
      />
    </div>
  );
}
