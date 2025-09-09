"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/lib/constants/routes";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-64 p-0">
        <VisuallyHidden>
          <h2>Mobile Sidebar Navigation</h2>
        </VisuallyHidden>

        <div className="flex h-full flex-col bg-sidebar-background">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-sidebar-background rounded-full" />
              </div>
              <span className="text-lg font-semibold text-background">Logo</span>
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
      </SheetContent>
    </Sheet>
  );
}

export default MobileSidebar;
