import { useAuthStore } from "@/features/auth/store/auth.store";
import { getSidebarItemsForRole } from "@/config/roles-permissions.config";
import { SidebarItem } from "./sidebar-item";

interface SidebarContentProps {
  collapsed?: boolean;
  onItemClick?: () => void;
}

export function SidebarContent({
  collapsed = false,
  onItemClick,
}: SidebarContentProps) {
  const user = useAuthStore((state) => state.user);
  const navigation = getSidebarItemsForRole(user?.role || "SUPER_ADMIN");

  return (
    <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
      {navigation.map((item) => (
        <SidebarItem
          key={item.href}
          item={item}
          collapsed={collapsed}
          onClick={onItemClick}
        />
      ))}
    </nav>
  );
}