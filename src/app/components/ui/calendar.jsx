"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "./utils";
import { buttonVariants } from "./button";

/**
 * Minimalist Tailwind Calendar component
 */
function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 bg-white rounded-lg shadow-sm w-full", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4",
        caption: "flex justify-between items-center text-sm font-medium mb-2",
        nav: "flex items-center gap-2",
        nav_button: cn(buttonVariants({ variant: "outline", size: "sm" }), "p-1"),
        table: "w-full border-separate border-spacing-1",
        head_row: "flex",
        head_cell: "flex-1 text-center font-medium text-gray-500 text-xs",
        row: "flex w-full mt-1",
        cell: "flex-1 text-center",
        day: cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "w-8 h-8 p-0 m-0 rounded-full transition-colors hover:bg-blue-100"
        ),
        day_selected: "bg-blue-500 text-white hover:bg-blue-600",
        day_today: "bg-blue-100 text-blue-700",
        day_disabled: "text-gray-300 opacity-50 cursor-not-allowed",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("w-4 h-4 text-gray-500", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("w-4 h-4 text-gray-500", className)} {...props} />
        ),
      }}
      {...props}
    />
  );
}

export { Calendar };