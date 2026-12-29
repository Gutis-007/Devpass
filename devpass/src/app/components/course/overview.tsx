import Image from "next/image";
import type { ReactNode } from "react";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { Icon } from "../ui/icons";

export function Instructor({
  name,
  role,
  photo = "/instructor.png",
}: {
  name: string;
  role: string;
  photo?: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-card border border-outline-variant bg-surface-container-low p-4 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:bg-transparent lg:px-0 lg:py-2">
      <Image
        src={photo}
        alt=""
        width={48}
        height={48}
        className="size-12 rounded-full border border-outline-variant object-cover"
      />
      <div>
        <p className="text-title-md">{name}</p>
        <p className="text-body-md text-on-surface-variant">{role}</p>
      </div>
    </div>
  );
}

export function CourseIntro({
  title,
  description,
  badges,
  actions,
  children,
}: {
  title: string;
  description: string;
  badges?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="grid min-w-0 gap-5 lg:gap-6">
      {badges && <div className="flex flex-wrap gap-2">{badges}</div>}
      <h1 className="max-w-[18ch] text-balance text-display-lg-mobile md:text-display-lg">
        {title}
      </h1>
      <p className="text-body-md text-on-surface-variant md:text-body-lg">
        {description}
      </p>
      {actions && (
        <div className="hidden flex-wrap gap-4 lg:flex">{actions}</div>
      )}
      {children}
    </div>
  );
}

export function ProjectCard({
  title,
  version,
  code,
  facts,
}: {
  title: string;
  version?: string;
  code: string;
  facts: { label: string; value: string }[];
}) {
  return (
    <Card className="grid gap-4">
      <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
        <Icon name="cube" className="text-primary" />
        <h2 className="flex-1 font-sans text-title-md">{title}</h2>
        {version && <Badge>{version}</Badge>}
      </div>
      <pre
        tabIndex={0}
        aria-label="Exemplo de código"
        className="min-w-0 overflow-x-auto rounded-control bg-inverse-surface p-4 font-mono text-mono-sm leading-relaxed text-inverse-on-surface"
      >
        <code className="whitespace-pre-wrap break-words">{code}</code>
      </pre>
      <dl className="grid grid-cols-2 gap-2">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-control bg-surface-container-low p-2"
          >
            <dt className="font-mono text-mono-sm text-on-surface-variant">
              {label}
            </dt>
            <dd className="text-title-md">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
