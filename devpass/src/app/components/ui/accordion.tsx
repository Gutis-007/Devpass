import type { ReactNode } from "react";
import { Icon } from "./icons";

export function Accordion({
  summary,
  children,
  name,
  defaultOpen = false,
}: {
  summary: ReactNode;
  children: ReactNode;
  name?: string;
  defaultOpen?: boolean;
}) {
  return (
    <details
      name={name}
      open={defaultOpen}
      className="group rounded-card border border-outline-variant bg-surface-container-lowest"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-card p-4 md:px-6 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 text-title-md">{summary}</span>
        <Icon
          name="chevron"
          className="text-on-surface-variant transition-transform duration-accordion ease-accordion group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="rounded-b-card border-t border-outline-variant bg-surface-container-low p-4 md:px-6">
        {children}
      </div>
    </details>
  );
}
