import React from "react";

/**
 * Badge: Küçük etiket / pill component
 * @param {string} children - Badge içeriği
 * @param {string} variant - "default" | "secondary" | "destructive" | "outline"
 * @param {string} className - Ek Tailwind sınıfları
 */
export function Badge({ children, variant = "default", className = "", ...props }) {
  let baseClasses =
    "inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 gap-1";

  let variantClasses = "";

  switch (variant) {
    case "secondary":
      variantClasses = "bg-gray-200 text-gray-800 hover:bg-gray-300";
      break;
    case "destructive":
      variantClasses = "bg-red-500 text-white hover:bg-red-600";
      break;
    case "outline":
      variantClasses = "border border-gray-300 text-gray-800 hover:bg-gray-100";
      break;
    default:
      variantClasses = "bg-blue-500 text-white hover:bg-blue-600";
  }

  return (
    <span
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}