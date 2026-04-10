import React from "react";

/**
 * AspectRatio: İçeriğin genişlik/yükseklik oranını korur.
 * @param {number} ratio - Oran, örn: 16/9, 1/1
 * @param {React.ReactNode} children - İçerik
 * @param {string} className - Ek Tailwind sınıfları
 */
export function AspectRatio({ ratio = 1, children, className = "", ...props }) {
  return (
    <div
      className={`relative w-full ${className}`}
      style={{ paddingTop: `${100 / ratio}%` }}
      {...props}
    >
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}