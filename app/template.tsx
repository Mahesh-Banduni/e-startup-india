import type { ReactNode } from "react";
import ScrollRevealObserver from "./components/ScrollRevealObserver";

/**
 * Root template that remounts on route changes, providing a smooth page-enter
 * transition and re-initializing scroll-triggered reveal observers.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="page-enter flex-1 flex flex-col">
      <ScrollRevealObserver />
      {children}
    </div>
  );
}
