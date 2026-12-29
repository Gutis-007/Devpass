# Componentes da DevPass

Importe pelo alias `@/app/components`. No VS Code, use Ctrl + clique sobre um componente para ver as propriedades disponíveis.

## Montagem do curso

- Use `<Header links={[{ label: "Conteúdo", href: "#conteudo" }]} />`. O botão padrão aponta para `#planos`. Passe `action={null}` para escondê-lo no checkout.
- Dentro de `main`, use `page-container grid gap-8 py-6 lg:gap-section lg:py-12`.
- Na abertura, use `grid items-center gap-6 lg:grid-cols-12`. Coloque `CourseIntro` em sete colunas e `ProjectCard` em cinco. Para seguir o Stitch, oculte o cartão com `hidden lg:block lg:col-span-5` no elemento que o envolve.
- Na seção com `id="conteudo"`, combine `SectionHeading` e `Stat` à esquerda com `Syllabus` à direita. A propriedade `modules` recebe uma lista de `CourseModule`. O campo `count` indica o total de aulas, mesmo se a prévia mostrar poucas.
- Termine com `Footer`. Passe a informação complementar como conteúdo entre as tags.

```tsx
import { Badge, ButtonLink, CourseIntro, Icon, Instructor } from "@/app/components";

<CourseIntro
  title="React Pro — Do Zero à Produção"
  description="Construa aplicações React testadas e prontas para produção."
  badges={<><Badge>Acesso digital imediato</Badge><Badge variant="neutral">48 aulas • 32h</Badge></>}
  actions={<>
    <ButtonLink href="#planos"><Icon name="bolt" /> Ver planos</ButtonLink>
    <ButtonLink href="#conteudo" variant="outline">Explorar ementa</ButtonLink>
  </>}
>
  <Instructor name="Lucas Mendes" role="Staff Frontend Engineer" />
</CourseIntro>
```

## Seleção e resumo

Mantenha a seleção no componente pai comum aos planos e ao resumo. Exemplo mínimo para uma lista de planos com ao menos um item, com preços em centavos.

```tsx
"use client";

import { useState } from "react";
import { CheckoutBar, OrderSummary, PlanPicker, type Plan } from "@/app/components";

export function Compra({ plans }: { plans: Plan[] }) {
  const [id, setId] = useState(plans.find(p => p.recommended)?.id ?? plans[0]?.id);
  const plan = plans.find(p => p.id === id);
  if (!plan) return <p>Nenhum plano disponível.</p>;

  return (
    <>
      <section id="planos">
        <h2 className="mb-6 text-headline-md">Escolha seu plano</h2>
        <PlanPicker plans={plans} selectedId={id} onSelect={setId} />
      </section>
      <CheckoutBar plan={plan} />
      <section id="checkout">
        <OrderSummary course="React Pro" plan={plan} />
      </section>
    </>
  );
}
```

Exemplo de item do catálogo

```tsx
const pro = {
  id: "pro", name: "Pro", cents: 9990, recommended: true,
  benefits: [
    { text: "Curso completo", included: true },
    { text: "Mentoria ao vivo", included: false },
  ],
};
```

A barra usa `sticky` no celular, limitada pelo contêiner pai. Para navegar para outra rota, passe um `ButtonLink` em `action` e defina como a seleção será recuperada no destino.

## Checkout

Coloque `CustomerFields` dentro de um formulário. Os campos usam os nomes `name` e `email`. Passe erros de validação em `errors={{ email: "Confira o e-mail informado." }}`. Para campos adicionais, use `Input` com `id`, `name` e `label`.

Use `Button` com `type="submit"` e `isLoading` durante o envio. Para botões apenas com ícone, use `iconOnly` e forneça `aria-label`.

`PaymentStatus` exibe o estado recebido. Informe `mode="demo"` ou `mode="sandbox"` e um dos estados de `PaymentState`. Exemplo visual de espera

```tsx
<PaymentStatus mode="demo" status="pending">
  <p>Aguardando o resultado da demonstração.</p>
</PaymentStatus>
```

A validação de negócio, o envio e a interpretação do retorno ficam com a tela ou o hook de pagamento. O exemplo de montagem não envia dados.
