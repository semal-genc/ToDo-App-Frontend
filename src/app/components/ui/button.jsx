import React from "react";

/** Button variants for Tailwind */
const buttonClasses = {
  variant: {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    destructive:
      "bg-destructive text-white hover:bg-destructive/90 focus:ring-destructive/20",
    outline:
      "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
  },
  size: {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3 py-1.5 text-sm",
    lg: "h-10 px-6 py-2",
    icon: "w-9 h-9 p-2",
  },
};

/** Simple Button component without Radix */
export function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  ...props
}) {
  const variantClass = buttonClasses.variant[variant] || "";
  const sizeClass = buttonClasses.size[size] || "";

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all disabled:opacity-50 ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}