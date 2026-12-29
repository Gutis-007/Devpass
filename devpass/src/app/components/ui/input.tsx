import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

export function Input({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: InputProps) {
  const description = [
    props["aria-describedby"],
    hint && id + "-hint",
    error && id + "-error",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid min-w-0 gap-1.5">
      <label htmlFor={id} className="text-label-lg">
        {label}
      </label>
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={description || undefined}
        className={`min-h-11 w-full rounded-control border border-outline bg-surface-container-lowest px-3 py-2
          placeholder:text-on-surface-variant aria-invalid:border-error disabled:opacity-60 ${className}`}
      />
      {hint && (
        <p id={id + "-hint"} className="text-body-md text-on-surface-variant">
          {hint}
        </p>
      )}
      {error && (
        <p role="alert" id={id + "-error"} className="text-body-md text-error">
          {error}
        </p>
      )}
    </div>
  );
}
