"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps } from "sonner";

function Toaster({ className, ...props }) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      data-slot="toaster"
      theme={theme}
      className={className ?? "toaster group"}
      style={{
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)",
      }}
      {...props}
    />
  );
}

export { Toaster };