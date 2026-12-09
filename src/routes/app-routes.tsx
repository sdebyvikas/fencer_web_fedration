// src/routes/app-routes.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthGuard } from "@/components/auth/auth-guard";
import { GuestGuard } from "@/components/auth/guest-guard";
import { RoleGuard } from "@/components/auth/role-guard";
import { AppLayout } from "@/components/layouts/app-layout";

import SettingsLayout from "@/pages/settings/settings-layout";
import NotFoundPage from "@/pages/not-found-page";

// Array Config Import
import {
    PUBLIC_ROUTES,
    PROTECTED_ROUTES,
    SETTINGS_SUB_ROUTES,
} from "./routes.config";

export function AppRoutes() {
    return (
        <Routes>
            {/* 1. Public / Guest Routes via map */}
            <Route element={<GuestGuard />}>
                {PUBLIC_ROUTES.map(({ path, component: Component }) => (
                    <Route key={path} path={path} element={<Component />} />
                ))}
            </Route>

            {/* 2. Protected Routes via map + Dynamic RoleGuard */}
            <Route element={<AuthGuard />}>
                <Route element={<AppLayout />}>
                    {PROTECTED_ROUTES.map(({ path, component: Component }) => (
                        <Route key={path} element={<RoleGuard requiredRoute={path} />}>
                            <Route path={path} element={<Component />} />
                        </Route>
                    ))}

                    {/* Settings Sub-routes via map */}
                    <Route path="/settings" element={<SettingsLayout />}>
                        <Route index element={<Navigate to="/settings/appearance" replace />} />
                        {SETTINGS_SUB_ROUTES.map(({ path, component: Component }) => (
                            <Route key={path} path={path} element={<Component />} />
                        ))}
                    </Route>
                </Route>
            </Route>

            {/* Root Redirect & 404 Fallback */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}
