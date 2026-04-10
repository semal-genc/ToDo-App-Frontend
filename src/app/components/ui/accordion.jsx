import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

export function Accordion({ children, ...props }) {
  return (
    <AccordionPrimitive.Root {...props}>
      {children}
    </AccordionPrimitive.Root>
  )
}

export function AccordionItem({ children, className = "", ...props }) {
  return (
    <AccordionPrimitive.Item
      className={`border-b border-gray-200 ${className}`}
      {...props}
    >
      {children}
    </AccordionPrimitive.Item>
  )
}

export function AccordionTrigger({ children, className = "", ...props }) {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger
        className={`
          group flex w-full items-center justify-between py-3 text-sm font-medium text-gray-800
          transition hover:text-indigo-600
          ${className}
        `}
        {...props}
      >
        {children}

        <ChevronDown
          className="w-4 h-4 text-gray-400 transition-transform duration-200 group-data-[state=open]:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({ children, className = "", ...props }) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden text-sm text-gray-600 data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp"
      {...props}
    >
      <div className={`pb-3 ${className}`}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}