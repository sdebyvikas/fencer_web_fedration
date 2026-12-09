import { Link } from "react-router-dom";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { AxeplayLogo } from "@/components/shared/axeplay-logo";
import { SidebarContent } from "./sidebar-content";
import { cn } from "@/lib/utils";
import collapseLogo from "@/assets/logos/axeplaylogo_collapse.png";

interface SidebarProps {
  collapsed?: boolean;
}

export function Sidebar({ collapsed = false }: SidebarProps) {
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

  const roleTitle = getRoleTitle();

  const displayName =
    user?.name ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "Portal Admin";

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 hidden h-screen transition-all duration-300 lg:flex lg:flex-col",
        // Deep Slate Dark Background with high-contrast border:
        "bg-[#0f172a] text-slate-100 border-r border-slate-800/90 shadow-2xl",
        collapsed ? "w-[76px]" : "w-[280px]",
      )}
    >
      {/* 1. Brand Logo Header */}
      <div className="flex h-16 items-center border-b border-slate-800/80 px-4 bg-slate-950/40">
        <Link
          to="/dashboard"
          className="flex items-center justify-center gap-3 overflow-hidden text-left w-full"
        >
          {collapsed ? (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl mx-auto transition-transform hover:scale-105">
              <img
                src={collapseLogo}
                alt="AXEPLAY"
                className="h-9 w-9 object-contain"
              />
            </div>
          ) : (
            <div className="flex items-center gap-2.5 py-1">
              <AxeplayLogo variant="light" size="md" className="h-8" />
            </div>
          )}
        </Link>
      </div>

      {/* 2. User Profile Card */}
      {!collapsed ? (
        <div className="mx-3 mt-3 mb-2 p-3 rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white font-extrabold text-sm shadow-md ring-2 ring-primary/30 overflow-hidden">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>
                  {user?.firstName?.charAt(0) || displayName.charAt(0) || "A"}
                </span>
              )}
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-900" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-xs font-bold text-white tracking-tight">
                {displayName}
              </h3>
              <p className="truncate text-[11px] font-semibold text-primary mt-0.5">
                {roleTitle}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-3 mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary font-bold text-xs ring-1 ring-primary/30">
          {user?.firstName?.charAt(0) || displayName.charAt(0) || "A"}
        </div>
      )}

      {/* 3. Navigation List */}
      <SidebarContent collapsed={collapsed} />

      {/* 4. Bottom Accent Decorator */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950/80 to-transparent" />
    </aside>
  );
}
