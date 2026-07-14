import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Lightweight cross-fade between routes. Pure opacity + tiny translate
 * (no blur/scale) so it stays GPU-cheap and never feels laggy.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div key={pathname} className="page-fade">
      {children}
    </div>
  );
}

