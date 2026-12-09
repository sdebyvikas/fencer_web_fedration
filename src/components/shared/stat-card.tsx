// src/components/shared/stat-card.tsx
import React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatCardColor =
  | "amber"
  | "emerald"
  | "sky"
  | "purple"
  | "rose"
  | "blue"
  | "primary"
  | "slate";

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  color?: StatCardColor;
  className?: string;
  iconBgClassName?: string;
  iconClassName?: string;
  subtitle?: string;
  badge?: React.ReactNode;
  onClick?: () => void;
}

const COLOR_MAP: Record<StatCardColor, { bg: string; icon: string }> = {
  amber: {
    bg: "bg-amber-100 dark:bg-amber-950/50",
    icon: "text-amber-600 dark:text-amber-400",
  },
  emerald: {
    bg: "bg-emerald-100 dark:bg-emerald-950/50",
    icon: "text-emerald-600 dark:text-emerald-400",
  },
  sky: {
    bg: "bg-sky-100 dark:bg-sky-950/50",
    icon: "text-sky-600 dark:text-sky-400",
  },
  purple: {
    bg: "bg-purple-100 dark:bg-purple-950/50",
    icon: "text-purple-600 dark:text-purple-400",
  },
  rose: {
    bg: "bg-rose-100 dark:bg-rose-950/50",
    icon: "text-rose-600 dark:text-rose-400",
  },
  blue: {
    bg: "bg-blue-100 dark:bg-blue-950/50",
    icon: "text-blue-600 dark:text-blue-400",
  },
  primary: {
    bg: "bg-primary/10",
    icon: "text-primary",
  },
  slate: {
    bg: "bg-slate-100 dark:bg-slate-800",
    icon: "text-slate-600 dark:text-slate-300",
  },
};

export function StatCard({
  title,
  value,
  icon: Icon,
  color = "primary",
  className,
  iconBgClassName,
  iconClassName,
  subtitle,
  badge,
  onClick,
}: StatCardProps) {
  const colorStyles = COLOR_MAP[color] || COLOR_MAP.primary;

  return (
    <div
      onClick={onClick}
      className={cn(
        "p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5 transition-all",
        onClick && "cursor-pointer hover:border-primary/40 hover:shadow-sm",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-bold",
          iconBgClassName || colorStyles.bg,
          iconClassName || colorStyles.icon,
        )}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1">
          <p className="text-xs font-semibold text-slate-500 truncate">
            {title}
          </p>
          {badge}
        </div>
        <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
          {value}
        </p>
        {subtitle && (
          <p className="text-[11px] text-muted-foreground truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
