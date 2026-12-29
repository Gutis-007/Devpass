import type { ReactNode } from "react";

const styles = {
  highlight: "bg-secondary-container text-on-secondary-container text-label-sm",
  neutral: "bg-surface-container-high font-mono text-mono-sm",
  number: "bg-surface-variant text-primary font-mono text-mono-sm",
};

export function Badge({
  variant = "highlight",
  dot,
  children,
}: {
  variant?: keyof typeof styles;
  dot?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 py-1 ${styles[variant]} ${variant === "number" ? "rounded-control px-2" : "rounded-full px-3"}`}
    >
      {dot && (
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}
