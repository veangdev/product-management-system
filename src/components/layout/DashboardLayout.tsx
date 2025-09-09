"use client";

import type React from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";
import { cn } from "@/lib/utils";
import MobileSidebar from "./MobileSidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export function DashboardLayout({ children, className, title }: DashboardLayoutProps) {
  return (
    <div className={cn("flex h-screen bg-background", className)}>
      <MobileSidebar />
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={title}/>
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
