import * as React from "react";

const MOBILE_BREAKPOINT = 768; // px cinsinden mobil maksimum genişlik

/**
 * useIsMobile hook
 * Ekran genişliğine göre mobil olup olmadığını döner.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    // Başlangıçta durumu ayarla
    checkMobile();

    // Resize event listener ekle
    window.addEventListener("resize", checkMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}