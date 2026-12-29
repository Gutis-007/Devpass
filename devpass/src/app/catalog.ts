import type { CourseModule, Plan } from "./components";

export const course = "React Pro — Do Zero à Produção";

const common = [
  { text: "Curso completo (48 aulas)", included: true },
  { text: "Certificado digital", included: true },
];

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    cents: 4990,
    label: "Essencial",
    benefits: [
      ...common,
      { text: "Projetos práticos", included: false },
      { text: "Comunidade exclusiva", included: false },
      { text: "Mentoria ao vivo", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    cents: 9990,
    recommended: true,
    benefits: [
      ...common,
      { text: "4 projetos práticos de produção", included: true },
      { text: "Comunidade exclusiva", included: true },
      { text: "Mentoria ao vivo", included: false },
    ],
  },
  {
    id: "ultimate",
    name: "Ultimate",
    cents: 14990,
    label: "Completo",
    benefits: [
      ...common,
      { text: "4 projetos práticos de produção", included: true },
      { text: "Comunidade exclusiva", included: true },
      { text: "Mentoria ao vivo + Code Review", included: true },
    ],
  },
];

export const modules: CourseModule[] = [
  {
    title: "Fundamentos modernos e renderização",
    count: 10,
    duration: "6h20",
    lessons: [
      {
        title: "Ciclo de reconciliação, Fiber e renderização concorrente",
        duration: "38m",
      },
      {
        title: "Composição avançada, Compound Components e TypeScript estrito",
        duration: "44m",
      },
      {
        title: "Custom Hooks idiomáticos e controle de efeitos colaterais",
        duration: "52m",
      },
    ],
  },
  {
    title: "Estado global, cache e TanStack Query",
    count: 12,
    duration: "8h10",
    lessons: [
      {
        title: "Separando estado de servidor e estado de interface",
        duration: "41m",
      },
      {
        title: "Mutations otimistas, invalidação seletiva e retry resiliente",
        duration: "56m",
      },
    ],
  },
  {
    title: "Testes automatizados e performance",
    count: 14,
    duration: "9h30",
    lessons: [
      {
        title: "Pirâmide de testes com Vitest e Testing Library",
        duration: "48m",
      },
      { title: "Testes de ponta a ponta e Core Web Vitals", duration: "62m" },
    ],
  },
  {
    title: "Arquitetura, CI/CD e produção",
    count: 12,
    duration: "8h00",
    lessons: [
      {
        title: "Pipelines no GitHub Actions, preview deploys e feature flags",
        duration: "45m",
      },
      {
        title: "Observabilidade com Sentry, telemetria e rollback seguro",
        duration: "50m",
      },
    ],
  },
];
