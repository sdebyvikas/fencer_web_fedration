import { useState } from "react";
import {
  UserCheck,
  Search,
  Plus,
  Phone,
  Mail,
  Award,
  GraduationCap,
  Calendar,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCampsData } from "../camps.store";
import { AddCoachModal } from "./add-coach-modal";
import { cn } from "@/lib/utils";

export function CoachesListTab() {
  const { coaches } = useCampsData();
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredCoaches = coaches.filter((c) => {
    const term = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(term) ||
      c.specialization.toLowerCase().includes(term) ||
      c.phone.includes(term) ||
      c.email.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Search & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search coach by name, role, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-xl bg-card border-border"
          />
        </div>

        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="rounded-xl gap-2 font-bold shadow-xs shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Coach</span>
        </Button>
      </div>

      {/* Coaches Grid */}
      {filteredCoaches.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border-dashed">
          <UserCheck className="h-12 w-12 text-muted-foreground/50 mb-3" />
          <h3 className="text-base font-bold text-foreground">No Coaches Found</h3>
          <p className="text-xs text-muted-foreground max-w-sm mt-1">
            No coaches match your search criteria. Add a new coach to assign them to state training camps.
          </p>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            variant="outline"
            className="mt-4 rounded-xl gap-2 text-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            Register First Coach
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCoaches.map((coach) => {
            const initials = coach.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .substring(0, 2)
              .toUpperCase();

            return (
              <Card
                key={coach.id}
                className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
              >
                {/* Header Profile */}
                <div className="flex items-start gap-3.5">
                  <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 font-bold text-primary-foreground shadow-xs ring-2 ring-primary/20 overflow-hidden">
                    {coach.avatar ? (
                      <img
                        src={coach.avatar}
                        alt={coach.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-base tracking-tight">{initials}</span>
                    )}
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-card" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {coach.name}
                      </h4>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="h-3 w-3" />
                        Active
                      </span>
                    </div>

                    <p className="truncate text-xs font-semibold text-primary mt-0.5">
                      {coach.specialization}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {coach.experienceYears} Years Experience • {coach.sport}
                    </p>
                  </div>
                </div>

                {/* Contact & Association Info */}
                <div className="mt-4 space-y-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="truncate text-foreground font-medium">{coach.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="truncate">{coach.email}</span>
                  </div>
                </div>

                {/* Certifications & Badges */}
                {coach.certifications && coach.certifications.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5 pt-2 border-t border-border/40">
                    {coach.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground/80"
                      >
                        <Award className="h-3 w-3 text-amber-500" />
                        <span className="truncate max-w-[180px]">{cert}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Bottom Footer Info */}
                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px]">
                  <span className="text-muted-foreground">Assigned Camps</span>
                  <span className="font-bold text-foreground">
                    {coach.assignedCampsCount || 0} Camps Active
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Coach Modal */}
      <AddCoachModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}
