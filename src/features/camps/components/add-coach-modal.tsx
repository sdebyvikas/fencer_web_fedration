import { useState } from "react";
import { UserCheck, Sparkles, X, Award, Phone, Mail, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useCampsData } from "../camps.store";
import type { Coach } from "../camps.types";

interface AddCoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCoachCreated?: (coach: Coach) => void;
}

const SPECIALIZATIONS = [
  "Head Coach & Technical Evaluator",
  "Fitness & Conditioning Lead",
  "Recurve Technical Specialist",
  "Compound Bow Specialist",
  "Mental Conditioning & Psychology",
  "Biomechanics & Form Specialist",
  "Junior Development Coach",
];

export function AddCoachModal({ isOpen, onClose, onCoachCreated }: AddCoachModalProps) {
  const { addCoach } = useCampsData();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sport: "Archery",
    specialization: SPECIALIZATIONS[0],
    experienceYears: 5,
    certifications: "NIS Certified, State Coach Level 2",
    stateName: "Maharashtra",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error("Please enter the coach's full name");
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("Please provide a valid contact number");
      return;
    }

    setIsSubmitting(true);
    try {
      const certList = formData.certifications
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

      const newCoach = addCoach({
        name: formData.name.trim(),
        email: formData.email.trim() || `${formData.name.toLowerCase().replace(/\s+/g, ".")}@axeplay.com`,
        phone: formData.phone.trim(),
        sport: formData.sport,
        specialization: formData.specialization,
        experienceYears: Number(formData.experienceYears) || 3,
        certifications: certList,
        status: "ACTIVE",
        stateName: formData.stateName,
      });

      toast.success(`Coach "${newCoach.name}" added successfully!`);
      if (onCoachCreated) {
        onCoachCreated(newCoach);
      }
      onClose();
    } catch (err) {
      toast.error("Failed to add coach. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/80 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Register New Coach / Evaluator</h2>
              <p className="text-xs text-muted-foreground">
                Add an accredited coach to your State Association registry
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <Label htmlFor="coach-name" className="text-xs font-semibold">
              Coach Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="coach-name"
              placeholder="e.g. Anand Deshpande"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="rounded-xl"
              required
            />
          </div>

          {/* Contact Details (Phone & Email) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="coach-phone" className="text-xs font-semibold">
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  id="coach-phone"
                  placeholder="+91 98200 00000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="rounded-xl pl-9"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="coach-email" className="text-xs font-semibold">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  id="coach-email"
                  type="email"
                  placeholder="coach@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="rounded-xl pl-9"
                />
              </div>
            </div>
          </div>

          {/* Specialization & Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="coach-spec" className="text-xs font-semibold">
                Specialization / Primary Role
              </Label>
              <select
                id="coach-spec"
                value={formData.specialization}
                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {SPECIALIZATIONS.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="coach-exp" className="text-xs font-semibold">
                Experience (Years)
              </Label>
              <Input
                id="coach-exp"
                type="number"
                min={1}
                max={40}
                value={formData.experienceYears}
                onChange={(e) =>
                  setFormData({ ...formData, experienceYears: Number(e.target.value) })
                }
                className="rounded-xl"
              />
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-1.5">
            <Label htmlFor="coach-cert" className="text-xs font-semibold">
              Accreditations & Certifications (comma-separated)
            </Label>
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                id="coach-cert"
                placeholder="e.g. NIS Diploma, World Archery Level 2"
                value={formData.certifications}
                onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                className="rounded-xl pl-9"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-border/80 pt-4 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl text-xs font-semibold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl gap-2 text-xs font-bold"
            >
              <Sparkles className="h-4 w-4" />
              <span>Save & Register Coach</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
