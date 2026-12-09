import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { isRouteAllowedForRole } from "@/config/roles-permissions.config";

interface RoleGuardProps {
    requiredRoute?: string;
}

export function RoleGuard({ requiredRoute }: RoleGuardProps) {
    const user = useAuthStore((state) => state.user);
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const checkPath = requiredRoute || location.pathname;
    const hasAccess = isRouteAllowedForRole(user.role, checkPath);

    if (!hasAccess) {
        // Agar route allowed nahi hai toh dashboard par bhej dega
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}
