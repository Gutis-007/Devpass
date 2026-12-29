import type { ReactNode } from "react";
import { ButtonLink } from "../ui/button";
import { Icon } from "../ui/icons";

export function Header({
  home = "/",
  links = [],
  action,
}: {
  home?: string;
  links?: { label: string; href: string }[];
  action?: ReactNode;
}) {
  return (
    <header className="border-b border-outline-variant">
      <div className="page-container flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
        <a
          href={home}
          className="inline-flex items-center gap-2 font-display text-headline-sm"
        >
          <span className="grid size-8 place-items-center rounded-control bg-primary text-on-primary">
            <Icon name="terminal" />
          </span>
          DevPass
        </a>
        {links.length > 0 && (
          <nav
            aria-label="Principal"
            className="hidden gap-8 text-label-lg text-on-surface-variant md:flex"
          >
            {links.map(({ href, label }) => (
              <a key={href} href={href} className="hover:text-primary">
                {label}
              </a>
            ))}
          </nav>
        )}
        {action === undefined ? (
          <ButtonLink href="#planos">
            <span className="md:hidden">Ver planos</span>
            <span className="hidden md:inline">Escolher plano</span>
          </ButtonLink>
        ) : (
          action
        )}
      </div>
    </header>
  );
}

export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="mt-auto border-t border-outline-variant bg-surface-container-low text-on-surface-variant">
      <div className="page-container flex flex-wrap justify-between gap-3 py-6 text-body-md">
        <span>DevPass • Educação técnica para desenvolvedores</span>
        <span className="font-mono text-mono-sm">{children}</span>
      </div>
    </footer>
  );
}
