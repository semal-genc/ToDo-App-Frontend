import { useState } from "react"

export function ImageWithFallback({
  src,
  alt = "image",
  className = "",
  fallbackText = "Image not found",
  ...props
}) {
  const [hasError, setHasError] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-gray-100 flex items-center justify-center ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
          {...props}
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-gray-400 text-sm">
          <span>⚠️</span>
          <span>{fallbackText}</span>
        </div>
      )}
    </div>
  )
}