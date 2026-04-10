import * as React from "react";

export function Alert({ className = "", variant = "default", children, ...props }) {
  const baseClasses =
    "relative w-full rounded-lg border px-4 py-3 text-sm grid grid-cols-[0_1fr] gap-y-1 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current";

  const variantClasses = {
    default: "bg-white text-gray-800 border-gray-200",
    destructive: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div role="alert" className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function AlertTitle({ className = "", children, ...props }) {
  return (
    <div className={`font-medium line-clamp-1 min-h-4 tracking-tight ${className}`} {...props}>
      {children}
    </div>
  );
}

export function AlertDescription({ className = "", children, ...props }) {
  return (
    <div className={`text-gray-600 text-sm mt-1 leading-relaxed ${className}`} {...props}>
      {children}
    </div>
  );
}