// src/features/camps/components/edit-camp-modal.tsx
import { useState, useEffect } from "react";
import {
  X,
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  Plus,
  Zap,
  Trash2,
  Search,
  Award,
  AlertCircle,
  Save,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useCampsData } from "../camps.store";
import type { CampCategory, CampEvent, Coach } from "../camps.types";
import { cn } from "@/lib/utils";

interface EditCampModalProps {
  camp: CampEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onCampUpdated?: (updatedCamp: CampEvent) => void;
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
  ],
  Delhi: [
    "Central Delhi",
    "East Delhi",
    "New Delhi",
    "North Delhi",
    "South Delhi",
    "West Delhi",
  ],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"],
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Salem",
    "Tiruchirappalli",
  ],
  "Uttar Pradesh": [
    "Lucknow",
    "Kanpur",
    "Varanasi",
    "Noida (Gautam Buddha Nagar)",
    "Agra",
  ],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
  Punjab: [
    "Ludhiana",
    "Amritsar",
    "Jalandhar",
    "Patiala",
    "SAS Nagar (Mohali)",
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
];

export function EditCampModal({
  camp,
  isOpen,
  onClose,
  onCampUpdated,
}: EditCampModalProps) {
  const { coaches, playersPool, updateCamp } = useCampsData();
  const user = useAuthStore((state) => state.user);
  const userState = camp?.state || user?.state || "Maharashtra";
  const availableDistricts =
    STATE_DISTRICTS_MAP[userState] || DEFAULT_DISTRICTS;

  const [activeTab, setActiveTab] = useState<
    "DETAILS" | "ATHLETES" | "COACHES"
  >("DETAILS");

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    category: "FITNESS_ASSESSMENT" as CampCategory,
    venue: "",
    city: "",
    state: userState,
    startDate: "",
    endDate: "",
    description: "",
    maxCapacity: 25,
  });

  const [selectedPlayerIds, setSelectedPlayerIds] = useState<string[]>([]);
  const [playerSearch, setPlayerSearch] = useState("");
  const [selectedCoachIds, setSelectedCoachIds] = useState<string[]>([]);
  const [coachPlayerMap, setCoachPlayerMap] = useState<
    Record<string, string[]>
  >({});
  const [coachRoleMap, setCoachRoleMap] = useState<Record<string, string>>({});

  // Sync state when modal opens or camp changes
  useEffect(() => {
    if (!camp) return;

    setFormData({
      name: camp.name || "",
      category: camp.category || "FITNESS_ASSESSMENT",
      venue: camp.venue || "",
      city: camp.city || "",
      state: camp.state || userState,
      startDate: camp.startDate || "",
      endDate: camp.endDate || "",
      description: camp.description || "",
      maxCapacity: camp.maxCapacity || 25,
    });

    setSelectedPlayerIds(camp.playerIds || []);

    const coachIds = (camp.coachAssignments || []).map((a) => a.coachId);
    setSelectedCoachIds(coachIds);

    const playerMap: Record<string, string[]> = {};
    const roleMap: Record<string, string> = {};
    (camp.coachAssignments || []).forEach((a) => {
      playerMap[a.coachId] = a.playerIds || [];
      roleMap[a.coachId] = a.assignedRole || a.coachSpecialization || "Coach";
    });
    setCoachPlayerMap(playerMap);
    setCoachRoleMap(roleMap);
  }, [camp, userState]);

  if (!isOpen || !camp) return null;

  // Toggle Player
  const handleTogglePlayer = (id: string) => {
    setSelectedPlayerIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        // Also remove from mapping
        const newMap = { ...coachPlayerMap };
        Object.keys(newMap).forEach((cId) => {
          newMap[cId] = (newMap[cId] || []).filter((pid) => pid !== id);
        });
        setCoachPlayerMap(newMap);
        return prev.filter((p) => p !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Toggle Coach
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

  // Auto-distribute evenly
  const handleAutoDistribute = () => {
    if (selectedCoachIds.length === 0) {
      toast.error("Please select at least 1 coach first");
      return;
    }
    if (selectedPlayerIds.length === 0) {
      toast.error("No athletes selected to distribute");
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
    toast.success("Athletes distributed evenly among assigned coaches!");
  };

  // Individual athlete coach assignment
  const handleAssignPlayerToCoach = (
    playerId: string,
    targetCoachId: string,
  ) => {
    setCoachPlayerMap((prev) => {
      const updated: Record<string, string[]> = {};
      selectedCoachIds.forEach((cId) => {
        updated[cId] = (prev[cId] || []).filter((id) => id !== playerId);
      });
      if (targetCoachId) {
        updated[targetCoachId] = [...(updated[targetCoachId] || []), playerId];
      }
      return updated;
    });
  };

  const getAssignedCoachId = (playerId: string): string => {
    for (const cId of selectedCoachIds) {
      if (coachPlayerMap[cId]?.includes(playerId)) {
        return cId;
      }
    }
    return "";
  };

  // Handle Save
  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter a camp title");
      setActiveTab("DETAILS");
      return;
    }
    if (!formData.city.trim()) {
      toast.error("Please select a district / city");
      setActiveTab("DETAILS");
      return;
    }
    if (!formData.startDate || !formData.endDate) {
      toast.error("Please set valid start and end dates");
      setActiveTab("DETAILS");
      return;
    }
    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.error("End date cannot be earlier than start date");
      setActiveTab("DETAILS");
      return;
    }
    if (selectedPlayerIds.length === 0) {
      toast.error("Please select at least 1 athlete for this camp");
      setActiveTab("ATHLETES");
      return;
    }
    if (selectedCoachIds.length === 0) {
      toast.error("Please assign at least 1 coach");
      setActiveTab("COACHES");
      return;
    }

    // Prepare coach assignments
    const coachAssignments = selectedCoachIds.map((cId) => {
      const coachObj = coaches.find((c) => c.id === cId);
      return {
        coachId: cId,
        coachName: coachObj?.name || "Assigned Coach",
        coachSpecialization: coachObj?.specialization || "Evaluator",
        assignedRole: coachRoleMap[cId] || "Coach",
        playerIds: coachPlayerMap[cId] || [],
      };
    });

    const updated = updateCamp(camp.id, {
      name: formData.name,
      category: formData.category,
      venue: formData.venue || `${formData.city} Sports Complex`,
      city: formData.city,
      state: formData.state,
      startDate: formData.startDate,
      endDate: formData.endDate,
      description: formData.description,
      maxCapacity: Number(formData.maxCapacity) || selectedPlayerIds.length,
      playerIds: selectedPlayerIds,
      coachAssignments,
    });

    toast.success("Camp details & roster updated successfully!");
    if (updated && onCampUpdated) {
      onCampUpdated(updated);
    }
    onClose();
  };

  const filteredPlayers = playersPool.filter((p) => {
    const term = playerSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) ||
      p.club.toLowerCase().includes(term) ||
      p.district.toLowerCase().includes(term)
    );
  });

  const allAssignedPlayerIds = Object.values(coachPlayerMap).flat();
  const unassignedCount =
    selectedPlayerIds.length - allAssignedPlayerIds.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative flex h-[90vh] max-h-[850px] w-full max-w-4xl flex-col rounded-2xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/80 px-6 py-4 bg-muted/20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Pencil className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                Edit Camp Details & Roster
              </h2>
              <p className="text-xs text-muted-foreground">
                Update schedule dates, venue location, enrolled athletes, and
                coach mappings.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-border/80 bg-card px-6 py-2.5 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("DETAILS")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer",
              activeTab === "DETAILS"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            📋 Camp Info & Dates
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("ATHLETES")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer",
              activeTab === "ATHLETES"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            🏃 Manage Athletes ({selectedPlayerIds.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("COACHES")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer",
              activeTab === "COACHES"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            👥 Coach Batches ({selectedCoachIds.length})
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* ================= TAB 1: DETAILS & DATES ================= */}
          {activeTab === "DETAILS" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Camp Event Title */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">
                  Camp Event Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Maharashtra State Selection Camp 2026"
                  className="rounded-xl"
                />
              </div>

              {/* Category Picker */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold">
                  Camp Objective & Category
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CAMP_CATEGORIES.map((cat) => (
                    <div
                      key={cat.key}
                      onClick={() =>
                        setFormData({ ...formData, category: cat.key })
                      }
                      className={cn(
                        "cursor-pointer rounded-xl border p-3 text-left transition-all",
                        formData.category === cat.key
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
                      {formData.state} State
                    </span>
                    <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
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
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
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
                    value={formData.maxCapacity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        maxCapacity: Number(e.target.value),
                      })
                    }
                    className="rounded-xl"
                  />
                </div>
              </div>

              {/* Venue */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">
                  Venue / Sports Facility
                </Label>
                <Input
                  value={formData.venue}
                  onChange={(e) =>
                    setFormData({ ...formData, venue: e.target.value })
                  }
                  placeholder="e.g. Balewadi High Performance Sports Complex"
                  className="rounded-xl"
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">
                    Camp Start Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                      className="rounded-xl pl-9 font-medium"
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
                      value={formData.endDate}
                      onChange={(e) =>
                        setFormData({ ...formData, endDate: e.target.value })
                      }
                      className="rounded-xl pl-9 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Guidelines */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">
                  Camp Instructions & Guidelines
                </Label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Reporting guidelines, dress code, testing protocols..."
                  className="w-full rounded-xl border border-input bg-background p-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>
            </div>
          )}

          {/* ================= TAB 2: ATHLETES ================= */}
          {activeTab === "ATHLETES" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Search player, club, or district..."
                    value={playerSearch}
                    onChange={(e) => setPlayerSearch(e.target.value)}
                    className="pl-9 rounded-xl text-xs"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-xl">
                    {selectedPlayerIds.length} Athletes Enrolled
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (selectedPlayerIds.length === filteredPlayers.length) {
                        setSelectedPlayerIds([]);
                        setCoachPlayerMap({});
                      } else {
                        setSelectedPlayerIds(filteredPlayers.map((p) => p.id));
                      }
                    }}
                    className="rounded-xl text-xs font-bold"
                  >
                    {selectedPlayerIds.length === filteredPlayers.length
                      ? "Deselect All"
                      : "Select All"}
                  </Button>
                </div>
              </div>

              {/* Players Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[440px] overflow-y-auto pr-1">
                {filteredPlayers.map((player) => {
                  const isSelected = selectedPlayerIds.includes(player.id);
                  return (
                    <div
                      key={player.id}
                      onClick={() => handleTogglePlayer(player.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border p-3 cursor-pointer transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary/30 shadow-2xs"
                          : "border-border hover:bg-muted/40",
                      )}
                    >
                      <div className="space-y-1 min-w-0 pr-2">
                        <div className="flex items-center gap-1.5">
                          <p className="font-bold text-xs text-foreground truncate">
                            {player.name}
                          </p>
                          {player.ranking && (
                            <span className="rounded bg-primary/10 px-1 py-0.2 text-[10px] font-bold text-primary shrink-0">
                              #{player.ranking}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {player.district} • {player.club}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {player.age} yrs • {player.gender}
                        </p>
                      </div>

                      <div
                        className={cn(
                          "h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors",
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground/40 bg-background",
                        )}
                      >
                        {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TAB 3: COACHES & BATCH MAPPING ================= */}
          {activeTab === "COACHES" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Top Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <div>
                  <h4 className="text-xs font-bold text-foreground">
                    Assign Coaches & Map Player Batches
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    Selected Athletes: <b>{selectedPlayerIds.length}</b> •
                    Assigned:{" "}
                    <b className="text-primary">
                      {allAssignedPlayerIds.length}
                    </b>{" "}
                    • Unassigned:{" "}
                    <b
                      className={
                        unassignedCount > 0
                          ? "text-amber-600 font-bold"
                          : "text-muted-foreground"
                      }
                    >
                      {unassignedCount}
                    </b>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleAutoDistribute}
                    className="rounded-xl gap-1.5 text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <span>Auto-Distribute Evenly</span>
                  </Button>
                </div>
              </div>

              {/* Coach Selection Chips */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold">
                  Select Participating Coaches:
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {coaches.map((coach) => {
                    const isSelected = selectedCoachIds.includes(coach.id);
                    const assignedPlayerCount =
                      coachPlayerMap[coach.id]?.length || 0;

                    return (
                      <div
                        key={coach.id}
                        onClick={() => handleToggleCoach(coach.id)}
                        className={cn(
                          "flex items-center justify-between rounded-xl border p-3 cursor-pointer transition-all",
                          isSelected
                            ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                            : "border-border hover:bg-muted/40",
                        )}
                      >
                        <div className="min-w-0 pr-2">
                          <p className="font-bold text-xs text-foreground truncate">
                            {coach.name}
                          </p>
                          <p className="text-[11px] text-primary font-medium truncate">
                            {coach.specialization}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isSelected && (
                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                              {assignedPlayerCount} Athletes
                            </span>
                          )}
                          <div
                            className={cn(
                              "h-5 w-5 rounded-md border flex items-center justify-center transition-colors",
                              isSelected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-muted-foreground/40 bg-background",
                            )}
                          >
                            {isSelected && (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Athlete-wise Coach Mapping Table */}
              <div className="space-y-2 pt-2">
                <Label className="text-xs font-semibold">
                  Athlete-to-Coach Mapping ({selectedPlayerIds.length}{" "}
                  Athletes):
                </Label>
                <div className="rounded-2xl border border-border/80 overflow-hidden bg-card max-h-56 overflow-y-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-muted/50 text-muted-foreground font-bold border-b border-border/70 uppercase text-[10px] sticky top-0">
                      <tr>
                        <th className="p-3">Athlete</th>
                        <th className="p-3">District / Club</th>
                        <th className="p-3 w-56">Assigned Coach</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {selectedPlayerIds.map((pid) => {
                        const pObj = playersPool.find((p) => p.id === pid);
                        const assignedCoachId = getAssignedCoachId(pid);

                        return (
                          <tr
                            key={pid}
                            className="hover:bg-muted/30 transition-colors"
                          >
                            <td className="p-3">
                              <p className="font-bold text-foreground">
                                {pObj?.name || `Athlete #${pid}`}
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                Rank #{pObj?.ranking || "-"}
                              </p>
                            </td>
                            <td className="p-3 text-muted-foreground">
                              {pObj?.district} • {pObj?.club}
                            </td>
                            <td className="p-3">
                              <select
                                value={assignedCoachId}
                                onChange={(e) =>
                                  handleAssignPlayerToCoach(pid, e.target.value)
                                }
                                className="w-full rounded-lg border border-input bg-background px-2.5 py-1 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                              >
                                <option value="">Select Coach...</option>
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
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-border/80 px-6 py-4 bg-muted/10 shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="rounded-xl text-xs font-semibold cursor-pointer"
          >
            Cancel
          </Button>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleSave}
              className="rounded-xl gap-2 text-xs font-bold shadow-xs cursor-pointer px-5"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Changes</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
