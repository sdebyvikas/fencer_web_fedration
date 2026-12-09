import { useState } from "react";
import { Outlet } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

interface AppLayoutProps {
  children?: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Fixed Sidebar */}
      <Sidebar collapsed={collapsed} />

      {/* Content Wrapper */}
      <div
        className={cn(
          "transition-all duration-300 min-h-screen flex flex-col",
          collapsed ? "lg:ml-[76px]" : "lg:ml-[280px]"
        )}
      >
        {/* Fixed Navbar (h-16) */}
        <Navbar
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed((prev) => !prev)}
        />

        {/* Scrollable Main Content (Fixed pt-20 px-4 pb-12 so it never tucks under navbar) */}
        <main className="flex-1 pt-20 sm:pt-22 px-4 sm:px-6 md:px-8 pb-12 max-w-7xl w-full mx-auto animate-in fade-in duration-300">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
