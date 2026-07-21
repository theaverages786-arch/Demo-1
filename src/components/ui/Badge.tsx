import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { PlotFileStatus } from "@/types";

type BadgeTone = "success" | "warning" | "info" | "neutral" | "danger";

const toneClasses: Record<BadgeTone, string> = {
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  info: "bg-sky-100 text-sky-700",
  neutral: "bg-neutral-100 text-neutral-600",
  danger: "bg-rose-100 text-rose-700",
};

const statusTone: Record<PlotFileStatus, BadgeTone> = {
  Available: "success",
  Booked: "info",
  Sold: "neutral",
  "On Hold": "warning",
  Cancelled: "danger",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status, className }: { status: PlotFileStatus; className?: string }) {
  return (
    <Badge tone={statusTone[status]} className={className}>
      {status}
    </Badge>
  );
}
