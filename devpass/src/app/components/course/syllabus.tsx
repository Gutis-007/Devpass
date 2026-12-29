import { Accordion } from "../ui/accordion";
import { Badge } from "../ui/badge";

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-control border border-outline-variant bg-surface-container-low p-4">
      <p className="font-display text-headline-md">{value}</p>
      <p className="mt-1 text-body-md text-on-surface-variant">{label}</p>
    </div>
  );
}

export type CourseModule = {
  title: string;
  count: number;
  duration: string;
  lessons: { title: string; duration?: string }[];
};

export function Syllabus({
  modules,
  group = "ementa",
}: {
  modules: CourseModule[];
  group?: string;
}) {
  return (
    <div className="grid gap-2">
      {modules.map((item, index) => {
        const number = String(index + 1).padStart(2, "0");
        const count = item.count === 1 ? "1 aula" : item.count + " aulas";
        return (
          <Accordion
            key={item.title}
            name={group}
            defaultOpen={index === 0}
            summary={
              <span className="grid gap-1 md:flex md:items-center md:gap-4">
                <span className="font-mono text-mono-sm text-primary md:hidden">
                  Módulo {number} • {count}
                </span>
                <span className="hidden md:block">
                  <Badge variant="number">{number}</Badge>
                </span>
                {item.title}
                <span className="ml-auto hidden shrink-0 font-mono text-mono-sm text-on-surface-variant md:block">
                  {count} • {item.duration}
                </span>
              </span>
            }
          >
            <ol className="grid gap-3 text-body-md">
              {item.lessons.map((lesson, i) => (
                <li
                  key={lesson.title}
                  className="flex items-center justify-between gap-3"
                >
                  <span>
                    {index + 1}.{i + 1} {lesson.title}
                  </span>
                  <span className="hidden font-mono text-mono-sm text-on-surface-variant md:block">
                    {lesson.duration}
                  </span>
                </li>
              ))}
            </ol>
          </Accordion>
        );
      })}
    </div>
  );
}
