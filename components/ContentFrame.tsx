import type { ReactNode } from "react";

export function ContentFrame({ children }: { children: ReactNode }) {
  return (
    <div className="content-ground content-frame-outline m-0 border-0 p-0 md:border-4 md:border-dashed md:p-16">
      {children}
    </div>
  );
}
