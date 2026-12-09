import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AxeplayLogo } from "@/components/shared/axeplay-logo";
import { SidebarContent } from "./sidebar-content";

export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((state) => state.user);

  const getRoleTitle = () => {
    switch (user?.role) {
      case "SUPER_ADMIN":
        return "National Apex Super Admin";
      case "FEDERATION_ADMIN":
        return user?.federationName || "National Federation Admin";
      case "STATE_ADMIN":
        return `${user?.state || "State"} Association Admin`;
      case "DSO_ADMIN":
        return "District Sports Officer (DSO)";
      case "CLUB_ADMIN":
        return "Club & Academy Admin";
      case "SCHOOL_ADMIN":
        return "School Sports Department";
      default:
        return "Administrator";
    }
  };

  const displayName =
    user?.name ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "Portal Admin";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-lg"
          />
        }
      >
        <Menu className="h-5 w-5" />
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[280px] p-0 flex flex-col bg-[#0f172a] text-slate-100 border-r border-slate-800/80"
      >
        {/* Header */}
        <div className="flex h-16 items-center border-b border-slate-800/80 px-4 bg-slate-950/40">
          <Link
            to="/dashboard"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <AxeplayLogo variant="light" size="md" className="h-8" />
          </Link>
        </div>

        {/* User Card */}
        <div className="mx-3 mt-3 mb-1 p-3 rounded-2xl border border-slate-800/90 bg-slate-900/60 shadow-inner">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground font-extrabold text-sm shadow-md ring-2 ring-primary/30 overflow-hidden">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{user?.firstName?.charAt(0) || displayName.charAt(0) || "A"}</span>
              )}
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0b0f19]" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-xs font-bold tracking-tight text-white">
                {displayName}
              </h3>
              <p className="truncate text-[11px] font-semibold text-primary/90 mt-0.5">
                {getRoleTitle()}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <SidebarContent onItemClick={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}