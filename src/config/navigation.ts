import {
  Award,
  CheckSquare,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  Palette,
  Settings,
  ShieldCheck,
  Tent,
  Trophy,
  Users,
} from "lucide-react";
import type { NavigationItem } from "@/types/navigation.types";
import type { RoleType } from "@/types/federation.types";

export const getNavigationItems = (role: RoleType = "SUPER_ADMIN"): NavigationItem[] => {
  if (role === "SUPER_ADMIN") {
    return [
      {
        title: "National Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Federations Directory",
        href: "/federations",
        icon: Globe2,
        badge: "5 Active",
      },
      {
        title: "State Associations",
        href: "/state-units",
        icon: MapPin,
      },
      {
        title: "All Tournaments",
        href: "/tournaments",
        icon: Trophy,
      },
      {
        title: "Registered Clubs",
        href: "/clubs",
        icon: GraduationCap,
      },
      {
        title: "Coaches",
        href: "/coaches",
        icon: Award,
      },
      {
        title: "Athletes Registry",
        href: "/players",
        icon: Users,
      },
      {
        title: "Sanctions & Approvals",
        href: "/approvals",
        icon: ShieldCheck,
        badge: 12,
        badgeColor: "bg-amber-500/20 text-amber-500",
      },
      {
        title: "Settings & Appearance",
        href: "/settings",
        icon: Settings,
      },
    ];
  }

  if (role === "FEDERATION_ADMIN") {
    return [
      {
        title: "Federation Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "State Units",
        href: "/state-units",
        icon: MapPin,
      },
      {
        title: "National Tournaments",
        href: "/tournaments",
        icon: Trophy,
        badge: "Live",
      },
      {
        title: "Affiliated Clubs",
        href: "/clubs",
        icon: GraduationCap,
      },
      {
        title: "Coaches",
        href: "/coaches",
        icon: Award,
      },
      {
        title: "National Players",
        href: "/players",
        icon: Users,
      },
      {
        title: "Sanction Requests",
        href: "/approvals",
        icon: ShieldCheck,
        badge: 5,
        badgeColor: "bg-amber-500/20 text-amber-500",
      },
      {
        title: "Federation Settings",
        href: "/settings",
        icon: Settings,
      },
    ];
  }

  // STATE_ADMIN
  return [
    {
      title: "State Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "District Chapters",
      href: "/state-units",
      icon: MapPin,
    },
    {
      title: "State Championships",
      href: "/tournaments",
      icon: Trophy,
    },
    {
      title: "Training Camps",
      href: "/camps",
      icon: Tent,
      badge: "Live",
    },
    {
      title: "District Clubs",
      href: "/clubs",
      icon: GraduationCap,
    },
    {
      title: "Coaches",
      href: "/coaches",
      icon: Award,
    },
    {
      title: "State Player Roster",
      href: "/players",
      icon: Users,
    },
    {
      title: "Club Approvals",
      href: "/approvals",
      icon: ShieldCheck,
      badge: 3,
    },
    {
      title: "State Settings",
      href: "/settings",
      icon: Settings,
    },
  ];
};