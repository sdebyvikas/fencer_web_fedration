import {
  Activity,
  Award,
  Bell,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  PaletteIcon,
  PlusCircle,
  School,
  Settings,
  Shield,
  ShieldCheck,
  Sliders,
  Swords,
  Tent,
  Trophy,
  User,
  Users,
} from "lucide-react";
import type { RoleType } from "@/types/federation.types";
import type { NavigationItem } from "@/types/navigation.types";

/**
 * 1. Base Menu Master Items List
 */
export const ALL_NAV_ITEMS: Record<string, NavigationItem> = {
  dashboard: {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  // Add Sports & Events Menu
  sports: {
    title: "Sports & Events",
    href: "/sports",
    icon: Trophy,
    // badge: "Catalog",
  },
  federations: {
    title: "Federations Directory",
    href: "/federations",
    icon: Globe2,
    // badge: "5 Active",
  },
  users: {
    title: "Platform Users",
    href: "/users",
    icon: Users,
  },
  stateAssociations: {
    title: "State Associations",
    href: "/state-units",
    icon: MapPin,
  },
  districtChapters: {
    title: "District & Sub-Units",
    href: "/state-units",
    icon: MapPin,
  },

  tournaments: {
    title: "Tournaments & Matches",
    href: "/tournaments",
    icon: Trophy,
  },

  camps: {
    title: "Camps & Selection",
    href: "/camps",
    icon: Tent,
    // badge: "Live",
  },

  clubs: {
    title: "Registered Clubs",
    href: "/clubs",
    icon: GraduationCap,
  },
  schools: {
    title: "Schools Directory",
    href: "/schools",
    icon: School,
  },
  coaches: {
    title: "Coaches",
    href: "/coaches",
    icon: Award,
  },
  students: {
    title: "Student Athletes",
    href: "/students",
    icon: Users,
  },
  players: {
    title: "Athletes",
    href: "/players",
    icon: Users,
  },
  fencers: {
    title: "Fencers",
    href: "/fencers",
    icon: Swords,
    children: [
      { title: "All Fencers", href: "/fencers/all", icon: Users },
      { title: "Pending Fencers", href: "/fencers/pending", icon: Users },
      // { title: "New Data Fencers", href: "/fencers/new-data", icon: Users },
      // { title: "Relookup Fencers", href: "/fencers/relookup", icon: Users },
      { title: "Verified Fencers", href: "/fencers/verified", icon: Users },
      { title: "Rejected Fencers", href: "/fencers/rejected", icon: Users },
      { title: "Approved Fencers", href: "/fencers/approved", icon: Users },
      { title: "Blocked Fencers", href: "/fencers/blocked", icon: Users },
      { title: "Migrated Fencers", href: "/fencers/migrated", icon: Users },
      // { title: "Renewed Fencers", href: "/fencers/renewed", icon: Users },
      // { title: "Offline Fencers", href: "/fencers/offline", icon: Users },
      // { title: "Send Remainder", href: "/fencers/send-remainder", icon: Bell },
    ],
  },
  // approvals: {
  //   title: "Sanctions & Approvals",
  //   href: "/approvals",
  //   icon: ShieldCheck,
  //   badge: 5,
  // },

  settings: {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    children: [
      { title: "Appearance", href: "/settings/appearance", icon: PaletteIcon },
      { title: "Profile", href: "/settings/profile", icon: User },
      { title: "Security", href: "/settings/security", icon: Shield },
      { title: "Notifications", href: "/settings/notifications", icon: Bell },
      { title: "Preferences", href: "/settings/preferences", icon: Sliders },
    ],
  },
};

/**
 * 2. Role-Based Permissions JSON
 * Backend se aane wale Role ke according exact Allowed Routes aur Sidebar Items
 */
export interface RolePermissionConfig {
  role: RoleType;
  displayName: string;
  allowedRoutes: string[]; // Routes jahan ye role ja sakta hai
  sidebarKeys: (keyof typeof ALL_NAV_ITEMS)[]; // Sidebar me kaunse menus dikhenge
}

export const ROLE_PERMISSIONS_CONFIG: Record<RoleType, RolePermissionConfig> = {
  SUPER_ADMIN: {
    role: "SUPER_ADMIN",
    displayName: "National Apex Super Admin",
    allowedRoutes: [
      "/dashboard",
      "/sports",
      "/federations",
      "/users",
      "/coaches",
      "/settings",
      // "/state-units",
      // "/tournaments",
      // "/clubs",
      // "/players",
      // "/approvals",
    ],
    sidebarKeys: [
      "dashboard",
      "sports",
      "federations",
      "users",
      "coaches",
      // "stateAssociations",
      // "tournaments",
      // "clubs",
      // "players",
      // "approvals",
      "settings",
    ],
  },

  FEDERATION_ADMIN: {
    role: "FEDERATION_ADMIN",
    displayName: "National Federation Admin",
    allowedRoutes: [
      "/dashboard",
      "/state-units", // State Associations Directory
      "/tournaments", // Tournaments & National Championships
      "/camps", // National Camps & Selection
      "/clubs", // All-India Clubs Directory
      "/schools", // All-India Schools Directory
      "/coaches", // Certified Coaches Registry
      "/players", // Athletes & Players Registry
      "/fencers/all",
      "/fencers/pending",
      "/fencers/verified",
      "/fencers/rejected",
      "/fencers/approved",
      "/fencers/migrated",
      "/fencers/blocked",
      "/settings",
    ],
    sidebarKeys: [
      "dashboard",
      "stateAssociations", // State Units Sidebar Menu
      "tournaments", // Tournaments Sidebar Menu
      "camps", // Camps & Selection
      "clubs", // Clubs Directory
      "schools", // Schools Directory
      "coaches", // Certified Coaches
      "fencers",
      // "players", // Athletes & Players Sidebar Menu
      "settings",
    ],
  },
  STATE_ADMIN: {
    role: "STATE_ADMIN",
    displayName: "State Association Admin",
    allowedRoutes: [
      "/dashboard",
      "/state-units",
      "/tournaments",
      "/camps",
      "/clubs",
      "/schools",
      // "/coaches",
      "/players",
      "/approvals",
      "/settings",
    ],
    sidebarKeys: [
      "dashboard",
      "districtChapters",
      "tournaments",
      "camps",
      "clubs",
      "schools",
      // "coaches",
      "players",
      "approvals",
      "settings",
    ],
  },

  DSO_ADMIN: {
    role: "DSO_ADMIN",
    displayName: "District Sports Officer (DSO)",
    allowedRoutes: [
      "/dashboard",
      "/schools",
      "/clubs",
      "/tournaments",
      "/camps",
      "/players",
      "/approvals",
      "/settings",
    ],
    sidebarKeys: [
      "dashboard",
      "schools",
      "clubs",
      "tournaments",
      "camps",
      "players",
      "approvals",
      "settings",
    ],
  },

  CLUB_ADMIN: {
    role: "CLUB_ADMIN",
    displayName: "Registered Sports Club",
    allowedRoutes: ["/dashboard", "/players", "/camps", "/settings"],
    sidebarKeys: ["dashboard", "players", "camps", "settings"],
  },

  SCHOOL_ADMIN: {
    role: "SCHOOL_ADMIN",
    displayName: "School Sports Department",
    allowedRoutes: ["/dashboard", "/tournaments", "/settings"],
    sidebarKeys: ["dashboard", "tournaments", "settings"],
  },
};

/**
 * Helper: Role ke hisab se sidebar items return karega
 */
export const getSidebarItemsForRole = (role: RoleType): NavigationItem[] => {
  const config = ROLE_PERMISSIONS_CONFIG[role];
  if (!config) return [];
  return config.sidebarKeys.map((key) => ALL_NAV_ITEMS[key]).filter(Boolean);
};

/**
 * Helper: Check karega ki kya ye role is route par allow hai
 */
export const isRouteAllowedForRole = (
  role: RoleType,
  path: string,
): boolean => {
  const config = ROLE_PERMISSIONS_CONFIG[role];
  if (!config) return false;
  return config.allowedRoutes.some((route) => path.startsWith(route));
};
