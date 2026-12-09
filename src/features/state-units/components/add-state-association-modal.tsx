// src/features/state-units/components/add-state-association-modal.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  X,
  MapPin,
  UserCheck,
  Mail,
  Phone,
  Eye,
  EyeOff,
  CheckCircle2,
  Loader2,
  Building2,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useCreateStateAssociation } from "../use-state-units";
import { useAuthStore } from "@/features/auth/store/auth.store";

const INDIAN_STATES = [
  { name: "Andhra Pradesh", code: "AP" },
  { name: "Arunachal Pradesh", code: "AR" },
  { name: "Assam", code: "AS" },
  { name: "Bihar", code: "BR" },
  { name: "Chhattisgarh", code: "CG" },
  { name: "Goa", code: "GA" },
  { name: "Gujarat", code: "GJ" },
  { name: "Haryana", code: "HR" },
  { name: "Himachal Pradesh", code: "HP" },
  { name: "Jharkhand", code: "JH" },
  { name: "Karnataka", code: "KA" },
  { name: "Kerala", code: "KL" },
  { name: "Madhya Pradesh", code: "MP" },
  { name: "Maharashtra", code: "MH" },
  { name: "Manipur", code: "MN" },
  { name: "Meghalaya", code: "ML" },
  { name: "Mizoram", code: "MZ" },
  { name: "Nagaland", code: "NL" },
  { name: "Odisha", code: "OD" },
  { name: "Punjab", code: "PB" },
  { name: "Rajasthan", code: "RJ" },
  { name: "Sikkim", code: "SK" },
  { name: "Tamil Nadu", code: "TN" },
  { name: "Telangana", code: "TS" },
  { name: "Tripura", code: "TR" },
  { name: "Uttar Pradesh", code: "UP" },
  { name: "Uttarakhand", code: "UK" },
  { name: "West Bengal", code: "WB" },
  { name: "Delhi", code: "DL" },
  { name: "Jammu & Kashmir", code: "JK" },
  { name: "Ladakh", code: "LA" },
  { name: "Chandigarh", code: "CH" },
  { name: "Puducherry", code: "PY" },
];

interface AddStateAssociationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

interface FormValues {
  stateName: string;
  code: string;
  contactEmail: string;
  contactPhone: string;
  presidentName?: string;
  secretaryName?: string;
  registrationNumber?: string;
  address?: string;
  adminFirstName: string;
  adminLastName: string;
  adminEmail: string;
  adminPassword: string;
}

export function AddStateAssociationModal({
  isOpen,
  onClose,
  onSuccess,
}: AddStateAssociationModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const user = useAuthStore((state) => state.user);
  const createStateMutation = useCreateStateAssociation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      stateName: "",
      code: "",
      contactEmail: "",
      contactPhone: "",
      presidentName: "",
      secretaryName: "",
      registrationNumber: "",
      address: "",
      adminFirstName: "",
      adminLastName: "",
      adminEmail: "",
      adminPassword: "",
    },
  });

  const selectedStateName = watch("stateName");

  const handleStateSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stateVal = e.target.value;
    const found = INDIAN_STATES.find((s) => s.name === stateVal);
    setValue("stateName", stateVal);
    if (found) {
      setValue("code", found.code);
    }
  };

  const onSubmit = async (values: FormValues) => {
    try {
      const payload = {
        name: values.stateName,
        code: values.code.toUpperCase(),
        sportId: user?.sportId,
        contactEmail: values.contactEmail,
        contactPhone: values.contactPhone,
        presidentName: values.presidentName || undefined,
        secretaryName: values.secretaryName || undefined,
        registrationNumber: values.registrationNumber || undefined,
        address: values.address || undefined,
        admin: {
          firstName: values.adminFirstName,
          lastName: values.adminLastName,
          email: values.adminEmail,
          password: values.adminPassword,
          role: "STATE_ADMIN",
        },
      };

      await createStateMutation.mutateAsync(payload);
      toast.success(
        `State Association for ${values.stateName} onboarded successfully!`,
      );
      reset();
      onClose();
      onSuccess?.();
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to onboard State Association",
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl border border-border/80 shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground font-heading">
                Onboard State Association
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Register a new state unit and create official State Admin login credentials.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Section 1: State Association Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground border-b border-border/40 pb-2">
              <Building2 className="h-4 w-4 text-primary" />
              <span>1. State Unit Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* State Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Select State <span className="text-destructive">*</span>
                </label>
                <select
                  value={selectedStateName}
                  onChange={handleStateSelect}
                  className="w-full h-10 px-3 rounded-xl border border-border/80 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  required
                >
                  <option value="">-- Choose State --</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.name}>
                      {s.name} ({s.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* State Abbreviation Code */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  State Short Code <span className="text-destructive">*</span>
                </label>
                <Input
                  {...register("code", { required: "State code is required" })}
                  placeholder="e.g. RJ, KA, MH"
                  className="rounded-xl h-10 uppercase"
                />
              </div>

              {/* Contact Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Official Association Email <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    {...register("contactEmail", {
                      required: "Contact email is required",
                    })}
                    placeholder="rajasthan.archery@state.org"
                    className="pl-9 rounded-xl h-10"
                  />
                </div>
              </div>

              {/* Contact Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Official Phone <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...register("contactPhone", {
                      required: "Contact phone is required",
                    })}
                    placeholder="+91 98765 43210"
                    className="pl-9 rounded-xl h-10"
                  />
                </div>
              </div>

              {/* President Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  President Name (Optional)
                </label>
                <Input
                  {...register("presidentName")}
                  placeholder="e.g. Dr. Rajesh Sharma"
                  className="rounded-xl h-10"
                />
              </div>

              {/* Secretary Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  General Secretary Name (Optional)
                </label>
                <Input
                  {...register("secretaryName")}
                  placeholder="e.g. Anand Kumar"
                  className="rounded-xl h-10"
                />
              </div>

              {/* Registration Number */}
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-foreground">
                  Affiliation / Registration Certificate No. (Optional)
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...register("registrationNumber")}
                    placeholder="e.g. SAA-RJ-2024-8841"
                    className="pl-9 rounded-xl h-10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: State Admin Credentials */}
          <div className="space-y-4 pt-2 border-t border-border/40">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground border-b border-border/40 pb-2">
              <UserCheck className="h-4 w-4 text-primary" />
              <span>2. State Admin Official Login Credentials</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Admin First Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Admin First Name <span className="text-destructive">*</span>
                </label>
                <Input
                  {...register("adminFirstName", {
                    required: "First name is required",
                  })}
                  placeholder="e.g. Suresh"
                  className="rounded-xl h-10"
                />
              </div>

              {/* Admin Last Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Admin Last Name <span className="text-destructive">*</span>
                </label>
                <Input
                  {...register("adminLastName", {
                    required: "Last name is required",
                  })}
                  placeholder="e.g. Verma"
                  className="rounded-xl h-10"
                />
              </div>

              {/* Admin Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Login Email <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    {...register("adminEmail", {
                      required: "Admin email is required",
                    })}
                    placeholder="admin.rajasthan@axeplay.com"
                    className="pl-9 rounded-xl h-10"
                  />
                </div>
              </div>

              {/* Admin Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Set Temporary Password <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    {...register("adminPassword", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                    placeholder="••••••••"
                    className="pr-10 rounded-xl h-10"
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
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || createStateMutation.isPending}
              className="rounded-xl font-bold gap-2 px-6"
            >
              {isSubmitting || createStateMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Onboarding...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Onboard State Unit</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
