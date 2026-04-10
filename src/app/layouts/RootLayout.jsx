"use client";

import { Outlet } from "react-router";
import { Navbar } from "../components/Navbar";
import { cn } from "../components/ui/utils";

export function RootLayout({ className, ...props }) {
  return (
    <div
      data-slot="root-layout"
      className={cn("min-h-screen bg-background", className)}
      {...props}
    >
      <Navbar />
      <Outlet />
    </div>
  );
}