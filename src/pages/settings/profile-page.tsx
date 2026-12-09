// src/pages/settings/profile-page.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useMyProfile, useUpdateMyProfile } from "@/features/profile";
import { toast } from "sonner";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Loader2,
  CheckCircle2,
  Clock,
  IdCard,
  Building,
  Copy,
  Check,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function ProfilePage() {
  const { data: profile, isLoading } = useMyProfile();
  const updateProfileMutation = useUpdateMyProfile();
  const [copiedFedId, setCopiedFedId] = useState(false);

  // Form State
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        phone: profile.phone || "",
      });
    }
  }, [profile]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfileMutation.mutateAsync({
        firstName: form.firstName.trim() || undefined,
        lastName: form.lastName.trim() || undefined,
        phone: form.phone.trim() || null,
      });
      toast.success("Profile details updated successfully!");
    } catch (err: any) {
      toast.error(err?.response?.data?.error?.message || "Failed to update profile");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFedId(true);
    toast.success("Federation ID copied to clipboard!");
    setTimeout(() => setCopiedFedId(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const roleTitle =
    profile?.role === "ADMIN"
      ? "Apex Platform Super Admin"
      : profile?.role === "FEDERATION"
        ? "National Federation Administrator"
        : profile?.role === "STATE"
          ? "State Association Administrator"
          : "Player / Athlete";

  return (
    <div className="space-y-6 max-w-3xl font-sans">
      {/* 1. Page Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-foreground font-heading tracking-tight flex items-center gap-2.5">
          <User className="h-6 w-6 text-primary" />
          <span>My Profile</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your personal account details and contact information.
        </p>
      </div>

      {/* 2. Hero Identity Card */}
      <Card className="rounded-3xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-6 shadow-sm">
        <div className="flex items-start gap-4">
          {/* <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary font-black text-2xl shadow-xs ring-1 ring-primary/20">
            {profile?.role === "ADMIN" ? "👑" : profile?.role === "FEDERATION" ? "🏆" : "🏛️"}
          </div> */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-extrabold text-foreground">
                {profile?.firstName} {profile?.lastName}
              </h2>
              <span className="rounded-md bg-primary/15 px-2.5 py-0.5 text-xs font-extrabold text-primary uppercase">
                {profile?.role}
              </span>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                ● {profile?.status || "ACTIVE"}
              </span>
            </div>

            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-foreground">{roleTitle}</span>
              <span>•</span>
              <span className="font-mono">{profile?.email}</span>
            </p>
          </div>
        </div>

        {/* Live Backend Response Metadata */}
        <div className="mt-5 pt-4 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-muted/40 border border-border/40">
            <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1">
              <Calendar className="h-3 w-3 text-primary" />
              Member Since
            </span>
            <p className="text-xs font-bold text-foreground mt-0.5">
              {profile?.createdAt ? formatDate(profile.createdAt) : "N/A"}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-muted/40 border border-border/40">
            <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1">
              <Clock className="h-3 w-3 text-emerald-500" />
              Last Login
            </span>
            <p className="text-xs font-bold text-foreground mt-0.5">
              {profile?.lastLoginAt ? formatDate(profile.lastLoginAt) : "Active session"}
            </p>
          </div>

          {profile?.federationId && (
            <div className="sm:col-span-2 p-3 rounded-xl bg-muted/40 border border-border/40 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1">
                  <Building className="h-3 w-3 text-primary" />
                  Assigned Federation ID
                </span>
                <p className="font-mono text-xs font-bold text-foreground mt-0.5">
                  {profile.federationId}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(profile.federationId!)}
                className="h-8 gap-1 text-xs text-primary cursor-pointer hover:bg-primary/10"
              >
                {copiedFedId ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedFedId ? "Copied" : "Copy ID"}</span>
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* 3. Personal Details Form */}
      <form onSubmit={handleUpdateProfile}>
        <Card className="rounded-3xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="border-b border-border/60 pb-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <IdCard className="h-4 w-4 text-primary" />
              <span>Personal Information</span>
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Update your administrator name and primary contact telephone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">First Name</Label>
              <Input
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="h-10 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Last Name</Label>
              <Input
                placeholder="Last Name"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="h-10 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                Email Address (Login ID)
              </Label>
              <Input
                value={profile?.email || ""}
                disabled
                className="h-10 rounded-xl bg-muted/40 cursor-not-allowed font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
                Contact Phone
              </Label>
              <Input
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="h-10 rounded-xl"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              disabled={updateProfileMutation.isPending}
              className="rounded-xl font-semibold gap-2 cursor-pointer"
            >
              {updateProfileMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
