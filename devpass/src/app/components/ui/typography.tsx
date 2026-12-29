import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  children,
  description,
}: {
  eyebrow: string;
  children: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div>
      <p className="mb-1 font-mono text-mono-sm uppercase text-primary">
        {eyebrow}
      </p>
      <h2 className="text-balance text-headline-md md:text-headline-lg">
        {children}
      </h2>
      {description && (
        <p className="mt-3 text-body-md text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
}

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function Price({ cents }: { cents: number }) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      {brl.format(cents / 100)}
    </span>
  );
}
