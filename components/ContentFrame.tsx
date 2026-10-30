import type { ReactNode } from "react";

export function ContentFrame({ children }: { children: ReactNode }) {
  return (
    <div className="content-ground m-0 border-0 p-0 md:border-4 md:border-dashed md:border-ink md:p-16">
      {children}
    </div>
  );
}