"use client";

import { cn } from "@/lib/utils";

interface TabsProps {
  tabs: string[];
  active: number;
  onChange: (index: number) => void;
  className?: string;
  idPrefix: string;
}

export function Tabs({ tabs, active, onChange, className, idPrefix }: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Section tabs"
      className={cn(
        "flex gap-1 overflow-x-auto border-b border-border [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {tabs.map((tab, index) => {
        const isActive = index === active;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${index}`}
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel-${index}`}
            onClick={() => onChange(index)}
            className={cn(
              "shrink-0 whitespace-nowrap border-b-[3px] px-4 py-3 text-sm font-semibold transition-colors",
              isActive
                ? "border-primary text-surface"
                : "border-transparent text-muted hover:text-surface"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
