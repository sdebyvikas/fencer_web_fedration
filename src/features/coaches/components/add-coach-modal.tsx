// src/features/coaches/components/add-coach-modal.tsx
import { useState } from "react";
import { X, Award, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth.store";
import type { CoachItem, CoachRole } from "../coaches.types";
import { useStatesList } from "@/features/players";

interface AddCoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCoach: (coach: CoachItem) => void;
}

export function AddCoachModal({
  isOpen,
  onClose,
  onAddCoach,
}: AddCoachModalProps) {
  const user = useAuthStore((state) => state.user);
  const { data: statesList = [] } = useStatesList();

  // 1. Personal Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<"MALE" | "FEMALE" | "OTHER">("MALE");
  const [dob, setDob] = useState("");

  // 2. State & Academy Details
  const [state, setState] = useState("Maharashtra");
  const [assignedAcademy, setAssignedAcademy] = useState("");
  const [role, setRole] = useState<CoachRole>("STATE_HEAD_COACH");
  const [experienceYears, setExperienceYears] = useState<number>(8);

  // 3. Identity & Achievements
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [achievements, setAchievements] = useState("");
  const [licenseExpiryDate, setLicenseExpiryDate] = useState("2028-12-31");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      toast.error("Please fill all required fields!");
      return;
    }

    const federationId =
      user?.federationId || (user as any)?.federation?._id || "fed-archery-india";
    const federationName =
      user?.federationName || (user as any)?.federation?.name || "Archery Association of India";
    const sport = (user as any)?.sport || "ARCHERY";

    const newCoach: CoachItem = {
      _id: `coach-${Date.now()}`,
      id: `coach-${Date.now()}`,
      federationId,
      federationName,
      sport,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim() || "+91 98765 43210",
      gender,
      dob: dob || "1985-05-15",
      licenseNumber: `COACH-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      certificationLevel: "NIS_CERTIFIED",
      primaryDiscipline: "HEAD_COACH",
      experienceYears: Number(experienceYears) || 5,
      state,
      assignedAcademy: assignedAcademy.trim() || "National Training Center",
      role,
      aadhaarNumber: aadhaarNumber.trim() || "892345671234",
      achievements:
        achievements.trim() ||
        "Senior National Accredited Coach with multiple state and national honors.",
      licenseExpiryDate: licenseExpiryDate || "2028-12-31",
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    };

    // 📡 Developer Debug: Log full universal payload to browser console
    console.group(
      "%c🏆 [AXEPLAY] Coach Registration Payload",
      "color: #0284c7; font-weight: bold; font-size: 13px;"
    );
    console.log("Federation ID:", federationId);
    console.log("Federation Name:", federationName);
    console.log("Sport Category:", sport);
    console.log("Coach Full Data Payload:", newCoach);
    console.groupEnd();

    onAddCoach(newCoach);
    toast.success(`Coach ${firstName} ${lastName} registered successfully!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto font-sans">
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-border bg-slate-50/50 dark:bg-muted/20 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-foreground font-heading">
                Register Coach
              </h2>
              <p className="text-xs text-slate-500 dark:text-muted-foreground">
                National coach registration and official license onboarding.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-muted/40 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-6 max-h-[75vh] overflow-y-auto"
        >
          {/* Section 1: Personal Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-foreground">
              1. Personal Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  First Name *
                </Label>
                <Input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="e.g. Sanjeeva"
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Last Name *
                </Label>
                <Input
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="e.g. Singh"
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Email Address *
                </Label>
                <Input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="coach@axeplay.in"
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Phone Number *
                </Label>
                <Input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98112 34567"
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Gender
                </Label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-normal text-foreground"
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Date of Birth
                </Label>
                <Input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Section 2: State & Academy Details */}
          <div className="space-y-3 pt-3 border-t border-border/70">
            <h4 className="text-xs font-bold text-foreground">
              2. State & Academy Details
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  State Association *
                </Label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-normal text-foreground"
                >
                  {statesList.length > 0 ? (
                    statesList.map((s: any) => (
                      <option key={s._id || s.name} value={s.name}>
                        {s.name} ({s.code || "IN"})
                      </option>
                    ))
                  ) : (
                    <>
                      <option value="Maharashtra">Maharashtra (MH)</option>
                      <option value="Rajasthan">Rajasthan (RJ)</option>
                      <option value="Andhra Pradesh">Andhra Pradesh (AP)</option>
                      <option value="Jharkhand">Jharkhand (JH)</option>
                      <option value="Haryana">Haryana (HR)</option>
                      <option value="Karnataka">Karnataka (KA)</option>
                      <option value="Punjab">Punjab (PB)</option>
                      <option value="Delhi">Delhi (DL)</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Designation / Role *
                </Label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-normal text-foreground"
                >
                  <option value="NATIONAL_HEAD_COACH">National Team Head Coach</option>
                  <option value="NATIONAL_ASST_COACH">National Assistant Coach</option>
                  <option value="STATE_HEAD_COACH">State Association Head Coach</option>
                  <option value="ACADEMY_HEAD_COACH">Academy Chief Coach</option>
                  <option value="STRENGTH_CONDITIONING_COACH">Strength & Conditioning Coach</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Experience (Years) *
                </Label>
                <Input
                  type="number"
                  min="1"
                  max="45"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Assigned Academy / Training Ground
                </Label>
                <Input
                  value={assignedAcademy}
                  onChange={(e) => setAssignedAcademy(e.target.value)}
                  placeholder="e.g. National Training Center / Sports Complex"
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Identity & Achievements */}
          <div className="space-y-3 pt-3 border-t border-border/70">
            <h4 className="text-xs font-bold text-foreground">
              3. Identity & Achievements
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  Aadhaar Number (12 Digits) *
                </Label>
                <Input
                  value={aadhaarNumber}
                  onChange={(e) => setAadhaarNumber(e.target.value)}
                  placeholder="892345671234"
                  maxLength={12}
                  className="mt-1 h-10 rounded-xl font-mono"
                />
              </div>
              <div>
                <Label className="text-xs font-normal text-muted-foreground">
                  License Expiry Date
                </Label>
                <Input
                  type="date"
                  value={licenseExpiryDate}
                  onChange={(e) => setLicenseExpiryDate(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-normal text-muted-foreground">
                Major Coaching Achievements & Awards
              </Label>
              <textarea
                rows={2}
                value={achievements}
                onChange={(e) => setAchievements(e.target.value)}
                placeholder="e.g. Dronacharya Awardee, Trained International Athletes, Multiple National Medals..."
                className="mt-1 w-full rounded-xl border border-border bg-card p-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl font-semibold text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-xl font-bold text-xs gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs"
            >
              <Check className="h-4 w-4" />
              <span>Register Coach</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
