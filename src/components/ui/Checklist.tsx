import { cn } from "@/lib/utils";

interface ChecklistProps {
  items: string[];
  className?: string;
  tone?: "light" | "dark";
}

export function Checklist({ items, className, tone = "light" }: ChecklistProps) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex items-start gap-3 text-[15px] leading-relaxed",
            tone === "dark" ? "text-white/70" : "text-muted"
          )}
        >
          <span
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
              tone === "dark" ? "bg-primary/20 text-primary-light" : "bg-primary/15 text-primary"
            )}
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
              <path
                d="M3 8.5L6 11.5L13 4.5"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
