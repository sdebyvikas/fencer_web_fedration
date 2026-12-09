// src/routes/routes.config.ts
import type { ComponentType } from "react";

// Auth Pages
import LoginPage from "@/pages/auth/login-page";
import RegisterPage from "@/pages/auth/register-page";

// Dashboard Feature Pages
import DashboardPage from "@/pages/dashboard/dashboard-page";
import FederationsPage from "@/pages/federations/federations-page";
import StateUnitsPage from "@/pages/state-units/state-units-page";
import TournamentsPage from "@/pages/tournaments/tournaments-page";
import ClubsPage from "@/pages/clubs/clubs-page";
import PlayersPage from "@/pages/players/players-page";
import ApprovalsPage from "@/pages/approvals/approvals-page";

// Settings Pages
import AppearancePage from "@/pages/settings/appearance-page";
import ProfilePage from "@/pages/settings/profile-page";
import SecurityPage from "@/pages/settings/security-page";
import NotificationsPage from "@/pages/settings/notifications-page";
import PreferencesPage from "@/pages/settings/preferences-page";
import SportsPage from "@/pages/sports/sports-page";
import UsersPage from "@/pages/users/users-page";
import CampsPage from "@/pages/camps/camps-page";
import SchoolsPage from "@/pages/schools/schools-page";
import StudentsPage from "@/pages/students/students-page";
import CoachesPage from "@/pages/coaches/coaches-page";
import AllFencersPage from "@/pages/fencers/all-fencers-page";
import PendingFencersPage from "@/pages/fencers/pending-fencers-page";
import VerifiedFencersPage from "@/pages/fencers/verified-fencers-page";
import RejectedFencersPage from "@/pages/fencers/rejected-fencers-page";
import ApprovedFencersPage from "@/pages/fencers/approved-fencers-page";
import MigratedFencersPage from "@/pages/fencers/migrated-fencers-page";
import BlockedFencersPage from "@/pages/fencers/blocked-fencers-page";

export interface RouteItem {
    path: string;
    component: ComponentType;
}

/**
 * 1. Public / Guest Routes Array
 */
export const PUBLIC_ROUTES: RouteItem[] = [
    { path: "/login", component: LoginPage },
    { path: "/register", component: RegisterPage },
];

/**
 * 2. Protected Feature Routes Array (With RoleGuard)
 */
export const PROTECTED_ROUTES: RouteItem[] = [
    { path: "/dashboard", component: DashboardPage },
    { path: "/sports", component: SportsPage },
    { path: "/federations", component: FederationsPage },
    { path: "/users", component: UsersPage },
    { path: "/state-units", component: StateUnitsPage },
    { path: "/tournaments", component: TournamentsPage },
    { path: "/camps", component: CampsPage },
    { path: "/clubs", component: ClubsPage },
    { path: "/schools", component: SchoolsPage },
    { path: "/coaches", component: CoachesPage },
    { path: "/students", component: StudentsPage },
    { path: "/players", component: PlayersPage },
    { path: "/fencers/all", component: AllFencersPage },
    { path: "/fencers/pending", component: PendingFencersPage },
    { path: "/fencers/verified", component: VerifiedFencersPage },
    { path: "/fencers/rejected", component: RejectedFencersPage },
    { path: "/fencers/approved", component: ApprovedFencersPage },
    { path: "/fencers/migrated", component: MigratedFencersPage },
    { path: "/fencers/blocked", component: BlockedFencersPage },
    { path: "/approvals", component: ApprovalsPage },
];

/**
 * 3. Settings Sub-Routes Array
 */
export const SETTINGS_SUB_ROUTES: RouteItem[] = [
    { path: "appearance", component: AppearancePage },
    { path: "profile", component: ProfilePage },
    { path: "security", component: SecurityPage },
    { path: "notifications", component: NotificationsPage },
    { path: "preferences", component: PreferencesPage },
];
