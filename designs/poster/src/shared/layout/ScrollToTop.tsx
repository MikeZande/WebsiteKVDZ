"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Next.js scrolt bij navigatie naar het begin van de pagina-inhoud, onder de kop.
 * Daardoor viel een nieuwe pagina soms een stukje naar beneden open. Dit zet de
 * pagina na elke paginawissel helemaal bovenaan, behalve bij links naar een #anker.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
