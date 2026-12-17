import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type ContainerProps = {
  as?: "div" | "main";
  children?: ReactNode;
  className?: string;
};

export function Container({ as: Component = "div", children, className }: ContainerProps) {
  return (
    <Component
      id={Component === "main" ? "main-content" : undefined}
      tabIndex={Component === "main" ? -1 : undefined}
      className={cn(
        "page-frame flex min-w-0 flex-col gap-10 py-8 sm:py-12",
        className
      )}
    >
      {children}
    </Component>
  );
}
