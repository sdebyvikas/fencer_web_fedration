import type { LucideIcon } from "lucide-react";
import type { RoleType } from "./federation.types";

export interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  badgeColor?: string;
  roles?: RoleType[];
  children?: NavigationItem[];
}