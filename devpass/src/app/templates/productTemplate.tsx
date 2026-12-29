import {
  Header,
  Badge,
  ButtonLink,
  Icon,
  Footer,
  CourseIntro,
  ProjectCard,
  Instructor,
  Price,
  SectionHeading,
  Stat,
  Syllabus,
} from "@/app/components";
import { course, modules, plans } from "../catalog";
import { Purchase } from "./purchase";

const projectCode = `// src/checkout/useDigitalPass.ts
export function useDigitalPass(planId: PlanTier) {
  const query = useSuspenseQuery({
    queryKey: ['pass', planId],
    queryFn: () => getPass(planId),
    staleTime: 60_000,
  });
  return query.data;
}`;

export function ProductTemplate() {
  return (
    <>
      <a href="#curso" className="sr-only focus:not-sr-only focus:p-3">
        Pular para o curso
      </a>
      <Header
        links={[
          { label: "O curso", href: "#curso" },
          { label: "Conteúdo", href: "#conteudo" },
          { label: "Planos", href: "#planos" },
          { label: "Testes da gateway", href: "/gateway/" },
        ]}
      />
      <main className="page-container grid gap-10 py-6 lg:gap-section lg:py-12">
        <Purchase>
          <section
            id="curso"
            className="grid min-w-0 items-center gap-6 lg:grid-cols-12"
          >
            <div className="min-w-0 lg:col-span-7">
              <CourseIntro
                title={course}
                description="Construa aplicações React resilientes, testadas e prontas para produção. Aprenda a estruturar um checkout digital, do primeiro componente ao deploy."
                badges={
                  <>
                    <Badge>Acesso digital imediato</Badge>
                    <Badge variant="neutral">48 aulas • 32h</Badge>
                  </>
                }
                actions={
                  <>
                    <ButtonLink href="#planos">
                      <Icon name="bolt" /> Ver planos a partir de{" "}
                      <Price
                        cents={Math.min(...plans.map((plan) => plan.cents))}
                      />
                    </ButtonLink>
                    <ButtonLink href="#conteudo" variant="outline">
                      Explorar ementa
                    </ButtonLink>
                  </>
                }
              >
                <Instructor
                  name="Lucas Mendes"
                  role="Staff Frontend Engineer • 9 anos com React em produção"
                />
              </CourseIntro>
            </div>
            <div className="hidden min-w-0 lg:col-span-5 lg:block">
              <ProjectCard
                title="Stack do projeto final"
                version="v19.0"
                code={projectCode}
                facts={[
                  { label: "Testes", value: "Vitest + Playwright" },
                  { label: "Entrega", value: "100% digital" },
                ]}
              />
            </div>
          </section>

          <section
            id="conteudo"
            className="grid min-w-0 items-start gap-5 lg:grid-cols-3 lg:gap-6"
          >
            <div>
              <SectionHeading eyebrow="Conteúdo programático">
                <span className="lg:hidden">Ementa do curso</span>
                <span className="hidden lg:inline">
                  Do primeiro hook ao deploy automatizado
                </span>
              </SectionHeading>
              <p className="mt-3 hidden text-body-md text-on-surface-variant lg:block">
                Quatro módulos sobre arquitetura, testes e desempenho em
                produção. Explore uma prévia das aulas.
              </p>
              <div className="mt-6 hidden grid-cols-2 gap-4 lg:grid">
                <Stat value="48" label="Aulas gravadas" />
                <Stat value="32h" label="Carga horária" />
              </div>
            </div>
            <div className="min-w-0 lg:col-span-2">
              <Syllabus modules={modules} />
            </div>
          </section>
        </Purchase>
      </main>
      <Footer>Ambiente de teste • Nenhuma cobrança real</Footer>
    </>
  );
}
