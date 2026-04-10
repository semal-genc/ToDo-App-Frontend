import React from "react";

/**
 * Avatar: Yuvarlak kullanıcı avatarı.
 * @param {string} src - Avatar resmi URL’si
 * @param {string} alt - Alt text
 * @param {string} fallback - Resim yoksa gösterilecek metin (örn: baş harf)
 * @param {string} className - Ek Tailwind sınıfları
 */
export function Avatar({ src, alt, fallback = "?", className = "", ...props }) {
  return (
    <div
      className={`relative flex w-10 h-10 shrink-0 overflow-hidden rounded-full bg-gray-200 ${className}`}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "";
          }}
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-gray-300 text-gray-700 font-medium">
          {fallback}
        </div>
      )}
    </div>
  );
}