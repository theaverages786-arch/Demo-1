import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type KickerProps = HTMLAttributes<HTMLSpanElement>;

export function Kicker({ className, children, ...props }: KickerProps) {
  return (
    <span
      className={cn(
        "inline-block text-sm font-bold uppercase tracking-[0.15em] text-primary",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
