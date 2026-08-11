import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid w-full grid-cols-1 gap-5 md:grid-cols-3", className)}>
      {children}
    </div>
  );
}

export function BentoGridItem({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("relative", className)}>{children}</div>;
}
