import { Moon, Sun, Monitor, Palette, Sparkles, Check } from "lucide-react";
import { useAppearanceStore } from "@/features/settings/store/appearance.store";
import { themes } from "@/features/settings/constants/themes";
import type { AccentColor, ThemeMode } from "@/features/settings/types/appearance.types";
import { cn } from "@/lib/utils";

const COLOR_OPTIONS: { id: AccentColor; name: string; hex: string }[] = [
  { id: "blue", name: "Royal Blue", hex: "#2563eb" },
  { id: "green", name: "Emerald Green", hex: "#16a34a" },
  { id: "purple", name: "Violet Purple", hex: "#9333ea" },
  { id: "red", name: "Crimson Red", hex: "#dc2626" },
  { id: "orange", name: "Sunset Orange", hex: "#ea580c" },
  { id: "amber", name: "Amber Gold", hex: "#d97706" },
  { id: "rose", name: "Rose Pink", hex: "#e11d48" },
  { id: "slate", name: "Deep Slate", hex: "#475569" },
];

export default function AppearancePage() {
  const { mode, setMode, accentColor, setAccentColor } = useAppearanceStore();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold text-foreground font-heading flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" />
          Theme & Appearance Customizer
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Personalize your visual experience. Changes apply in real-time across the entire portal.
        </p>
      </div>

      {/* Mode Selector (Light, Dark, System) */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Theme Mode
        </label>
        <div className="grid grid-cols-3 gap-3 max-w-md">
          {[
            { id: "light" as ThemeMode, label: "Light", icon: Sun },
            { id: "dark" as ThemeMode, label: "Dark", icon: Moon },
            { id: "system" as ThemeMode, label: "System", icon: Monitor },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl border p-3.5 transition-all cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary/10 ring-2 ring-primary/20 text-primary font-bold shadow-xs"
                    : "border-border/80 bg-background/50 hover:bg-accent hover:text-foreground text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1-Click Accent Color Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between max-w-xl">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <span>Accent Theme Color (1-Click Switch)</span>
            <Sparkles className="h-3.5 w-3.5 text-primary" />
          </label>
          <span className="text-xs font-semibold text-primary capitalize">
            Active: {accentColor}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
          {COLOR_OPTIONS.map((c) => {
            const isSelected = accentColor === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setAccentColor(c.id)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-3 transition-all cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary/10 ring-2 ring-primary/30 shadow-xs"
                    : "border-border/80 bg-background/50 hover:border-primary/40 hover:bg-accent"
                )}
              >
                <span
                  className="h-6 w-6 rounded-full border border-white/20 shadow-xs shrink-0 flex items-center justify-center text-white"
                  style={{ background: c.hex }}
                >
                  {isSelected && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="text-xs font-bold text-foreground truncate">
                  {c.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
