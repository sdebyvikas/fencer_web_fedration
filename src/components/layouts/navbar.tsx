import { useState } from "react";
import { Moon, PanelLeft, Sun, Palette, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileSidebar } from "./mobile-sidebar";
import { UserMenu } from "./user-menu";
import { cn } from "@/lib/utils";
import { useAppearanceStore } from "@/features/settings/store/appearance.store";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { DEMO_USERS } from "@/features/auth/constants/demo-users";
import { themes } from "@/features/settings/constants/themes";
import type { AccentColor } from "@/features/settings/types/appearance.types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavbarProps {
  collapsed: boolean;
  onToggleSidebar: () => void;
}

const ACCENT_COLORS: { key: AccentColor; label: string; color: string }[] = [
  { key: "blue", label: "Royal Blue", color: "#2563eb" },
  { key: "green", label: "Emerald", color: "#16a34a" },
  { key: "purple", label: "Violet", color: "#9333ea" },
  { key: "red", label: "Crimson", color: "#dc2626" },
  { key: "orange", label: "Orange", color: "#ea580c" },
  { key: "amber", label: "Amber Gold", color: "#d97706" },
  { key: "rose", label: "Rose Pink", color: "#e11d48" },
  { key: "slate", label: "Slate", color: "#475569" },
];

export function Navbar({ collapsed, onToggleSidebar }: NavbarProps) {
  const { mode, setMode, accentColor, setAccentColor } = useAppearanceStore();
  const { user, switchDemoUser } = useAuthStore();
  const [showColorPicker, setShowColorPicker] = useState(false);

  const isDark =
    mode === "dark" ||
    (mode === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const toggleDarkMode = () => {
    setMode(isDark ? "light" : "dark");
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 flex h-16 items-center justify-between border-b border-border/80 bg-card/85 backdrop-blur-md px-4 sm:px-6 transition-all duration-300",
        collapsed ? "left-[76px]" : "left-0 lg:left-[280px]"
      )}
    >
      {/* Left: Sidebar triggers & Active Federation Badge */}
      <div className="flex items-center gap-3">
        <MobileSidebar />

        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:flex rounded-xl text-muted-foreground hover:text-foreground"
          onClick={onToggleSidebar}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <PanelLeft
            className={cn(
              "h-5 w-5 transition-transform duration-200",
              collapsed && "rotate-180"
            )}
          />
        </Button>

      </div>

      {/* Right Controls: 1-Click Accent Colors, Dark/Light Mode, User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Accent Color Swatches Dropdown */}
        <DropdownMenu open={showColorPicker} onOpenChange={setShowColorPicker}>
          <DropdownMenuTrigger>
            <Button
              variant="outline"
              size="sm"
              className="h-9 gap-1.5 rounded-xl border-border px-2.5 font-medium shadow-2xs hover:bg-accent"
              title="1-Click Accent Color Picker"
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30 shadow-xs"
                style={{
                  background:
                    themes[accentColor]?.primary || "var(--primary)",
                }}
              />
              <Palette className="h-3.5 w-3.5 text-muted-foreground hidden sm:inline" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-56 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">
                1-Click Theme Color
              </span>
              <Sparkles className="h-3.5 w-3.5 text-primary" />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => {
                    setAccentColor(c.key);
                    setShowColorPicker(false);
                  }}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-lg p-1.5 hover:bg-muted transition-all cursor-pointer",
                    accentColor === c.key && "ring-2 ring-primary ring-offset-1 bg-muted"
                  )}
                  title={c.label}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-black/10 shadow-xs"
                    style={{ background: c.color }}
                  />
                  <span className="text-[10px] text-muted-foreground font-medium truncate w-full text-center">
                    {c.label.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* 1-Click Light / Dark Mode Toggle */}
        <Button
          variant="outline"
          size="icon"
          onClick={toggleDarkMode}
          className="h-9 w-9 rounded-xl border-border hover:bg-accent text-foreground transition-transform active:scale-95 shadow-2xs"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400 transition-all rotate-0 scale-100" />
          ) : (
            <Moon className="h-4 w-4 text-slate-700 transition-all rotate-0 scale-100" />
          )}
        </Button>

        {/* User Menu */}
        <UserMenu />
      </div>
    </header>
  );
}