import React from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";

/** Breadcrumb container */
export function Breadcrumb({ className = "", ...props }) {
  return (
    <nav aria-label="breadcrumb" className={className} {...props} />
  );
}

/** Breadcrumb list */
export function BreadcrumbList({ className = "", children, ...props }) {
  return (
    <ol
      className={`flex flex-wrap items-center gap-1.5 text-sm text-gray-500 break-words sm:gap-2.5 ${className}`}
      {...props}
    >
      {children}
    </ol>
  );
}

/** Single breadcrumb item */
export function BreadcrumbItem({ className = "", children, ...props }) {
  return (
    <li className={`inline-flex items-center gap-1.5 ${className}`} {...props}>
      {children}
    </li>
  );
}

/** Link inside breadcrumb */
export function BreadcrumbLink({ className = "", children, ...props }) {
  return (
    <a
      className={`hover:text-gray-800 transition-colors ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

/** Current page indicator */
export function BreadcrumbPage({ className = "", children, ...props }) {
  return (
    <span
      aria-current="page"
      className={`text-gray-900 font-normal ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

/** Separator between items */
export function BreadcrumbSeparator({ className = "", children, ...props }) {
  return (
    <li
      role="presentation"
      className={`[&>svg]:w-3.5 [&>svg]:h-3.5 ${className}`}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

/** Ellipsis for overflow */
export function BreadcrumbEllipsis({ className = "", ...props }) {
  return (
    <span
      role="presentation"
      className={`flex w-9 h-9 items-center justify-center ${className}`}
      {...props}
    >
      <MoreHorizontal className="w-4 h-4" />
      <span className="sr-only">More</span>
    </span>
  );
}