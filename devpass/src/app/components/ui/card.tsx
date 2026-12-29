import type { ComponentProps } from "react";

const styles = {
  default: "border-outline-variant bg-surface-container-lowest",
  muted: "border-outline-variant bg-surface-container-low",
  featured:
    "border-primary bg-surface-container-lowest ring-1 ring-primary shadow-sm shadow-primary/10",
};

export function Card({
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"div"> & { variant?: keyof typeof styles }) {
  return (
    <div
      {...props}
      className={`min-w-0 rounded-card border p-4 md:p-6 ${styles[variant]} ${className}`}
    />
  );
}
