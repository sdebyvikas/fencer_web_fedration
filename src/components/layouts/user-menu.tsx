// src/components/layouts/user-menu.tsx
import { LogOut, Palette, Settings, User as UserIcon, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { authSession } from "@/lib/auth/auth-session";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function UserMenu() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const initials =
    user?.name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "U";

  const handleLogout = () => {
    // 1. Clear all cached queries (Admin / Federation data)
    queryClient.clear();

    // 2. Clear tokens & storage
    authSession.clear();

    // 3. Clear auth store
    useAuthStore.getState().logout();

    // 4. Redirect to login
    navigate("/login", { replace: true });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button
          variant="ghost"
          className="flex h-10 items-center gap-2.5 rounded-xl px-2 hover:bg-accent cursor-pointer"
        >
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-xs text-primary-foreground shadow-sm">
            {initials}
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-background text-[8px]">
              {user?.badgeEmoji || "🏅"}
            </span>
          </div>

          <div className="hidden text-left xl:block max-w-[120px]">
            <p className="truncate text-xs font-semibold leading-tight text-foreground">
              {user?.name}
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              {user?.role?.replace("_", " ")}
            </p>
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-60 p-2">
        <div className="border-b border-border/80 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xl">{user?.badgeEmoji || "🏅"}</span>
            <div className="overflow-hidden">
              <p className="truncate text-xs font-bold text-foreground">{user?.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <Shield className="h-3 w-3 text-primary" />
            <span className="text-[10px] font-semibold text-primary uppercase">
              {user?.role?.replace("_", " ")}
            </span>
          </div>
        </div>

        <DropdownMenuItem
          onClick={() => navigate("/settings/profile")}
          className="cursor-pointer gap-2 py-2"
        >
          <UserIcon className="h-4 w-4" />
          <span>Profile Details</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => navigate("/settings/appearance")}
          className="cursor-pointer gap-2 py-2"
        >
          <Palette className="h-4 w-4" />
          <span>Theme & Appearance</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => navigate("/settings")}
          className="cursor-pointer gap-2 py-2"
        >
          <Settings className="h-4 w-4" />
          <span>Settings</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer gap-2 py-2 text-destructive focus:text-destructive"
        >
          <LogOut className="h-4 w-4 text-destructive" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
