import { PropsWithChildren, useEffect } from "react";
import { themes } from "../constants/themes";
import { useAppearanceStore } from "../store/appearance.store";

export function AppearanceProvider({ children }: PropsWithChildren) {
  const { mode, accentColor } = useAppearanceStore();

  // Handle Dark / Light / System Mode
  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = (isDark: boolean) => {
      if (isDark) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    };

    if (mode === "dark") {
      applyTheme(true);
    } else if (mode === "light") {
      applyTheme(false);
    } else {
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(systemDark);

      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = (e: MediaQueryListEvent) => applyTheme(e.matches);
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, [mode]);

  // Handle Accent Colors
  useEffect(() => {
    const root = document.documentElement;
    const theme = themes[accentColor];

    if (!theme) return;

    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--primary-foreground", theme.primaryForeground);
    root.style.setProperty("--sidebar-primary", theme.sidebarPrimary);
    root.style.setProperty("--sidebar-primary-foreground", theme.sidebarPrimaryForeground);
    root.style.setProperty("--ring", theme.ring);
    root.style.setProperty("--chart-1", theme.chart1);
    root.style.setProperty("--chart-2", theme.chart2);
    root.style.setProperty("--chart-3", theme.chart3);
    root.style.setProperty("--chart-4", theme.chart4);
    root.style.setProperty("--chart-5", theme.chart5);
  }, [accentColor]);

  return <>{children}</>;
}