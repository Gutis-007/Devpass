import type { ComponentProps } from "react";

const variants = {
  primary:
    "bg-primary text-on-primary enabled:hover:bg-primary-container enabled:hover:text-on-primary-container",
  outline:
    "border border-outline-variant bg-surface-container-lowest text-on-surface enabled:hover:bg-surface-container",
  ghost: "text-primary enabled:hover:bg-surface-container",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  isLoading?: boolean;
  iconOnly?: boolean;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control font-sans text-label-lg transition-colors duration-state ease-state motion-reduce:transition-none";

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { href: string; variant?: keyof typeof variants }) {
  return (
    <a
      {...props}
      className={`${base} px-5 py-3 hover:brightness-95 ${variants[variant]} ${className}`}
    />
  );
}

export default function Button({
  iconOnly = false,
  variant = "primary",
  type = "button",
  isLoading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || props["aria-busy"]}
      className={`
        ${base} ${iconOnly ? "size-11" : "px-5 py-3"}
        enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60
        ${variants[variant]} ${className}
      `}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin"
        />
      )}
      {isLoading && iconOnly ? null : children}
    </button>
  );
}
