import { Outlet } from "react-router-dom";
import { SettingsSidebar } from "@/features/settings/components/settings-sidebar";

export default function SettingsLayout() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading">
          Platform Settings ⚙️
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Customize your federation appearance, dark/light theme, security, and account preferences.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row items-start">
        <SettingsSidebar />
        <div className="min-w-0 flex-1 w-full rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
