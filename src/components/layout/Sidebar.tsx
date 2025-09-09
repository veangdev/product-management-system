"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { APP_ROUTES } from "@/lib/constants/routes";

interface SidebarProps {
  className?: string;
  logoName?: string;
}

function Sidebar({ className, logoName = "Logo" }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "hidden md:flex h-screen w-70 flex-col bg-sidebar-background",
        className
      )}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-sidebar-background rounded-full" />
          </div>
          <span className="text-xl font-semibold text-background">{logoName}</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {APP_ROUTES.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 h-[72px] rounded-lg text-sm font-medium transition-colors relative",
                    isActive
                      ? "text-background"
                      : "text-sidebar-indigo hover:text-background",
                    item.disabled && "disabled:pointer-events-none"
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-background rounded-r-full -ml-4" />
                  )}
                  <Icon className="w-5 h-5" />
                  {item.name}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
