import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "@/types/navigation.types";

interface SidebarItemProps {
  item: NavigationItem;
  collapsed?: boolean;
  onClick?: () => void;
}

export function SidebarItem({
  item,
  collapsed = false,
  onClick,
}: SidebarItemProps) {
  const { pathname } = useLocation();
  const hasChildren = item.children && item.children.length > 0;

  const isChildActive = hasChildren
    ? item.children!.some((child) => pathname === child.href || pathname.startsWith(child.href))
    : false;

  const isActive =
    pathname === item.href ||
    (!hasChildren && item.href !== "/dashboard" && pathname.startsWith(item.href)) ||
    isChildActive;

  const [isOpen, setIsOpen] = useState(isChildActive);

  useEffect(() => {
    if (isChildActive) {
      setIsOpen(true);
    }
  }, [pathname, isChildActive]);

  const Icon = item.icon;

  // Sub-menu dropdown item
  if (hasChildren && !collapsed) {
    return (
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(
            "group flex h-10 w-full items-center justify-between rounded-xl px-3.5 text-sm font-semibold transition-all duration-200 cursor-pointer",
            isActive
              ? "bg-primary text-white font-bold shadow-md shadow-primary/25"
              : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
          )}
        >
          <div className="flex items-center gap-3">
            <Icon
              className={cn(
                "h-4.5 w-4.5 shrink-0 transition-transform",
                isActive ? "text-white" : "text-slate-400 group-hover:text-white"
              )}
            />
            <span className="truncate">{item.title}</span>
          </div>

          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              isActive ? "text-white" : "text-slate-400 group-hover:text-white",
              isOpen && "rotate-180"
            )}
          />
        </button>

        {/* Sub-menu Dropdown */}
        {isOpen && (
          <div className="ml-4 space-y-1 border-l-2 border-slate-800 pl-2.5 pt-1 animate-in slide-in-from-top-1 duration-200">
            {item.children!.map((child) => {
              const isSubActive = pathname === child.href;
              const SubIcon = child.icon;

              return (
                <Link
                  key={child.href}
                  to={child.href}
                  onClick={onClick}
                  className={cn(
                    "flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-xs font-semibold transition-all",
                    isSubActive
                      ? "bg-primary text-white font-bold shadow-xs"
                      : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
                  )}
                >
                  {SubIcon && (
                    <SubIcon
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        isSubActive ? "text-white" : "text-slate-400"
                      )}
                    />
                  )}
                  <span className="truncate">{child.title}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Normal Single Item
  return (
    <Link
      to={item.href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex h-10 items-center rounded-xl px-3.5 text-sm font-semibold transition-all duration-200",
        isActive
          ? "bg-primary text-white font-bold shadow-md shadow-primary/30"
          : "text-slate-300 hover:bg-slate-800/80 hover:text-white",
        collapsed && "justify-center px-0"
      )}
      title={collapsed ? item.title : undefined}
    >
      <Icon
        className={cn(
          "h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105",
          isActive ? "text-white" : "text-slate-400 group-hover:text-white",
          !collapsed && "mr-3"
        )}
      />

      {!collapsed && (
        <div className="flex flex-1 items-center justify-between overflow-hidden">
          <span className="truncate">{item.title}</span>
          {item.badge !== undefined && (
            <span
              className={cn(
                "ml-2 rounded-full px-2 py-0.5 text-xs font-bold shrink-0",
                item.badgeColor || (isActive ? "bg-white/20 text-white" : "bg-primary text-white")
              )}
            >
              {item.badge}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
