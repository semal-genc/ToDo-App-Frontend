import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"

export function AlertDialog({ children, ...props }) {
  return <AlertDialogPrimitive.Root {...props}>{children}</AlertDialogPrimitive.Root>
}

export function AlertDialogTrigger(props) {
  return <AlertDialogPrimitive.Trigger {...props} />
}

export function AlertDialogOverlay({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Overlay
      className={`fixed inset-0 bg-black/50 z-50 ${className}`}
      {...props}
    />
  )
}

export function AlertDialogContent({ className = "", children, ...props }) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        className={`fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg ${className}`}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Content>
    </AlertDialogPrimitive.Portal>
  )
}

export function AlertDialogHeader({ className = "", ...props }) {
  return <div className={`flex flex-col gap-2 text-center sm:text-left ${className}`} {...props} />
}

export function AlertDialogFooter({ className = "", ...props }) {
  return <div className={`flex flex-col-reverse gap-2 sm:flex-row sm:justify-end ${className}`} {...props} />
}

export function AlertDialogTitle({ className = "", ...props }) {
  return <AlertDialogPrimitive.Title className={`text-lg font-semibold ${className}`} {...props} />
}

export function AlertDialogDescription({ className = "", ...props }) {
  return <AlertDialogPrimitive.Description className={`text-gray-600 text-sm ${className}`} {...props} />
}

export function AlertDialogAction({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Action
      className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition ${className}`}
      {...props}
    />
  )
}

export function AlertDialogCancel({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Cancel
      className={`px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100 transition ${className}`}
      {...props}
    />
  )
}