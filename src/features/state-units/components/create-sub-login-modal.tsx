// src/features/state-units/components/create-sub-login-modal.tsx
import { useState } from "react";
import {
  X,
  Building2,
  School,
  GraduationCap,
  Shield,
  KeyRound,
  Mail,
  Phone,
  User,
  MapPin,
  Sparkles,
  Copy,
  Check,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  useCreateDso,
  useCreateClub,
  useCreateSchool,
  type SubUnitRoleType,
} from "../index";
import { useSports } from "@/features/sports";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { cn } from "@/lib/utils";

interface CreateSubLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (unit: any) => void;
  defaultState?: string;
  defaultSport?: string;
}

const ROLES_LIST: {
  role: SubUnitRoleType;
  title: string;
  desc: string;
  icon: any;
  color: string;
  defaultPrefix: string;
}[] = [
  {
    role: "DSO",
    title: "District Sports Office (DSO)",
    desc: "Government/District Officer overseeing all schools & clubs in a district",
    icon: Building2,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/30",
    defaultPrefix: "dso",
  },
  {
    role: "CLUB",
    title: "Sports Club & Academy",
    desc: "Private or affiliated sports academy training registered athletes",
    icon: GraduationCap,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/30",
    defaultPrefix: "club",
  },
  {
    role: "SCHOOL",
    title: "School / Educational Institute",
    desc: "School or college sports department managing student athletes",
    icon: School,
    color: "text-amber-500 bg-amber-500/10 border-amber-500/30",
    defaultPrefix: "school",
  },
];

export function CreateSubLoginModal({
  isOpen,
  onClose,
  onSuccess,
  defaultState = "Karnataka",
  defaultSport = "badminton",
}: CreateSubLoginModalProps) {
  const user = useAuthStore((state) => state.user);

  // TanStack Mutations
  const createDsoMutation = useCreateDso();
  const createClubMutation = useCreateClub();
  const createSchoolMutation = useCreateSchool();

  // Sports Catalog Query
  const { data: sportsData } = useSports({ limit: 50 });
  const sportsList = sportsData?.sports || [];

  const [selectedRole, setSelectedRole] = useState<SubUnitRoleType>("DSO");
  const [selectedSportId, setSelectedSportId] = useState<string>("");
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("AxePass@2026");
  const [phone, setPhone] = useState("");
  const [board, setBoard] = useState<"CBSE" | "ICSE" | "STATE_BOARD" | "IB">("CBSE");
  const [showPassword, setShowPassword] = useState(false);
  const [createdUnit, setCreatedUnit] = useState<any | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const isPending =
    createDsoMutation.isPending ||
    createClubMutation.isPending ||
    createSchoolMutation.isPending;

  const handleRoleChange = (role: SubUnitRoleType) => {
    setSelectedRole(role);
    const prefix = role.toLowerCase();
    const distSlug = district
      ? district.toLowerCase().replace(/\s+/g, "")
      : "unit";
    setEmail(`${prefix}.${distSlug}@axeplay.sports`);
  };

  const handleDistrictChange = (val: string) => {
    setDistrict(val);
    const prefix = selectedRole.toLowerCase();
    const distSlug = val.trim().toLowerCase().replace(/\s+/g, "");
    if (distSlug) {
      setEmail(`${prefix}.${distSlug}@axeplay.sports`);
    }
  };

  const generateRandomPassword = () => {
    const chars =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$";
    let pass = "";
    for (let i = 0; i < 10; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
    toast.success("Generated strong secure password!");
  };

  const handleCopyCredentials = () => {
    if (!createdUnit) return;
    const text = `AXEPLAY SPORTS PORTAL CREDENTIALS:\nRole: ${createdUnit.role}\nUnit Name: ${createdUnit.name}\nEmail: ${createdUnit.email}\nPassword: ${createdUnit.password}\nLogin URL: ${window.location.origin}/login`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    toast.success("Credentials copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !district.trim() || !email.trim() || !password.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Determine target sportId
    const effectiveSportId =
      selectedSportId ||
      sportsList[0]?._id ||
      sportsList[0]?.id ||
      user?.sportId ||
      "";

    if ((selectedRole === "DSO" || selectedRole === "CLUB") && !effectiveSportId) {
      toast.error("Please select a sport for this unit.");
      return;
    }

    const regPrefix = selectedRole;
    const regNo = `${regPrefix}-${(defaultState || "KA").slice(0, 2).toUpperCase()}-${district.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    try {
      if (selectedRole === "DSO") {
        const res = await createDsoMutation.mutateAsync({
          sportId: effectiveSportId,
          name: name.trim(),
          district: district.trim(),
          contactPerson: contactPerson.trim() || `${name} Officer`,
          phone: phone.trim() || "+91 98000 00000",
          registrationNumber: regNo,
          admin: {
            email: email.trim().toLowerCase(),
            password: password.trim(),
          },
        });
        const unitData = {
          role: "DSO",
          name: name.trim(),
          district: district.trim(),
          state: defaultState,
          email: email.trim().toLowerCase(),
          password: password.trim(),
          registrationNumber: regNo,
        };
        setCreatedUnit(unitData);
        toast.success(`District Sports Office "${name}" created with login credentials!`);
        if (onSuccess) onSuccess(unitData);
      } else if (selectedRole === "CLUB") {
        const res = await createClubMutation.mutateAsync({
          sportId: effectiveSportId,
          name: name.trim(),
          district: district.trim(),
          licenseNo: regNo,
          contactPerson: contactPerson.trim() || `${name} Head Coach`,
          admin: {
            email: email.trim().toLowerCase(),
            password: password.trim(),
          },
        });
        const unitData = {
          role: "CLUB",
          name: name.trim(),
          district: district.trim(),
          state: defaultState,
          email: email.trim().toLowerCase(),
          password: password.trim(),
          licenseNo: regNo,
        };
        setCreatedUnit(unitData);
        toast.success(`Club & Academy "${name}" created with login credentials!`);
        if (onSuccess) onSuccess(unitData);
      } else if (selectedRole === "SCHOOL") {
        const res = await createSchoolMutation.mutateAsync({
          name: name.trim(),
          district: district.trim(),
          board,
          sportsIncharge: contactPerson.trim() || `${name} PE In-charge`,
          email: email.trim().toLowerCase(),
          phone: phone.trim() || "+91 98000 00000",
          affiliationNo: regNo,
          admin: {
            email: email.trim().toLowerCase(),
            password: password.trim(),
          },
        });
        const unitData = {
          role: "SCHOOL",
          name: name.trim(),
          district: district.trim(),
          state: defaultState,
          email: email.trim().toLowerCase(),
          password: password.trim(),
          affiliationNo: regNo,
        };
        setCreatedUnit(unitData);
        toast.success(`School "${name}" affiliated with login credentials!`);
        if (onSuccess) onSuccess(unitData);
      }
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to create sub-unit. Please check inputs.";
      toast.error(msg);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-border/80 bg-card p-6 sm:p-8 text-card-foreground shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Shield className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-foreground tracking-tight font-heading">
                  Create Sub-Unit Login Credentials
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  State Association:{" "}
                  <strong className="text-foreground">{defaultState}</strong>
                </p>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* If Created -> Show Credentials Success Box */}
        {createdUnit ? (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-emerald-950 dark:text-emerald-200">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-foreground">
                    Credentials Issued Successfully!
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Share these credentials with the unit coordinator for login.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-border/80 bg-card p-4 space-y-2.5 font-mono text-xs text-foreground">
                <div className="flex justify-between items-center pb-2 border-b border-border/60">
                  <span className="text-muted-foreground font-sans">Role:</span>
                  <span className="font-bold text-primary">
                    {createdUnit.role}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-border/60">
                  <span className="text-muted-foreground font-sans">
                    Unit Name:
                  </span>
                  <span className="font-bold">{createdUnit.name}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-border/60">
                  <span className="text-muted-foreground font-sans">
                    District:
                  </span>
                  <span>
                    {createdUnit.district}, {createdUnit.state}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-border/60">
                  <span className="text-muted-foreground font-sans">
                    Login Email:
                  </span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {createdUnit.email}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-sans">
                    Password:
                  </span>
                  <span className="font-bold bg-muted px-2 py-0.5 rounded text-primary">
                    {createdUnit.password}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Button
                variant="outline"
                onClick={handleCopyCredentials}
                className="w-full sm:flex-1 rounded-xl h-11 font-semibold gap-2 border-primary/30 hover:bg-primary/5 cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-primary" />
                    <span>Copy Credentials</span>
                  </>
                )}
              </Button>

              <Button
                onClick={onClose}
                className="w-full sm:flex-1 rounded-xl h-11 font-bold gap-2 cursor-pointer"
              >
                <span>Done</span>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Step 1: Select Role Type */}
            <div>
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                1. Select Entity Role Type
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-2">
                {ROLES_LIST.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedRole === item.role;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => handleRoleChange(item.role)}
                      className={cn(
                        "flex flex-col text-left p-3 rounded-2xl border transition-all cursor-pointer",
                        isSelected
                          ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary"
                          : "border-border hover:bg-muted/50",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <Icon
                          className={cn("h-4 w-4", item.color.split(" ")[0])}
                        />
                        <span className="font-bold text-xs text-foreground">
                          {item.role}
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-foreground mt-1">
                        {item.title.split("(")[0]}
                      </p>
                      <p className="text-[10px] text-muted-foreground line-clamp-2 mt-0.5 leading-tight">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sport Selection (For DSO & CLUB) */}
            {(selectedRole === "DSO" || selectedRole === "CLUB") && (
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  Select Sport Discipline <span className="text-destructive">*</span>
                </Label>
                <select
                  value={selectedSportId || (sportsList[0]?._id || sportsList[0]?.id || "")}
                  onChange={(e) => setSelectedSportId(e.target.value)}
                  className="w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                >
                  {sportsList.map((s: any) => (
                    <option key={s._id || s.id} value={s._id || s.id}>
                      {s.name} ({s.shortName || "SPORT"})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* School Board Selection */}
            {selectedRole === "SCHOOL" && (
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  Educational Board
                </Label>
                <select
                  value={board}
                  onChange={(e) => setBoard(e.target.value as any)}
                  className="w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                >
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                  <option value="STATE_BOARD">State Board</option>
                  <option value="IB">IB</option>
                </select>
              </div>
            )}

            {/* Step 2: Entity & District Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  District Name <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    required
                    placeholder="e.g. Mysuru, Hubballi, Belagavi"
                    value={district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="pl-9 h-10 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  Entity Legal / Official Name{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    required
                    placeholder={
                      selectedRole === "DSO"
                        ? "e.g. Mysuru District Sports Authority"
                        : selectedRole === "CLUB"
                          ? "e.g. Smashers Elite Academy"
                          : "e.g. Greenwood High School"
                    }
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-9 h-10 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Contact Person & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  Contact Person & Designation
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="e.g. Rajesh Kumar (Sports Director)"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    className="pl-9 h-10 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  Official Contact Phone
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="e.g. +91 98450 12345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-9 h-10 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Step 4: Login Email & Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl border border-primary/20 bg-primary/[0.03]">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">
                  Login Email <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9 h-10 rounded-xl font-mono text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-bold text-foreground">
                    Password <span className="text-destructive">*</span>
                  </Label>
                  <button
                    type="button"
                    onClick={generateRandomPassword}
                    className="text-[11px] font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    Auto-Generate
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9 pr-9 h-10 rounded-xl font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isPending}
                className="rounded-xl px-5 cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl px-6 font-bold shadow-md gap-2 cursor-pointer"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Provisioning...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="h-4 w-4" />
                    <span>Issue & Save Credentials</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

