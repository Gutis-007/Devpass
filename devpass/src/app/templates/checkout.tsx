import { useRef, useState, type FormEvent } from "react";
import {
  Badge,
  Button,
  Card,
  CustomerFields,
  Icon,
  OrderSummary,
  PaymentStatus,
  Price,
  SectionHeading,
  type Plan,
} from "../components";
import { course } from "../catalog";
import {
  createOrder,
  customerSchema,
  initiate,
  type PaymentResult,
} from "@/payment/contract";
import { demoTransport, scenarios, type Scenario } from "@/payment/demo";

type Attempt = PaymentResult | { status: "loading" | "cancelled" };

type CheckoutProps = {
  plan: Plan;
  onBusy: (busy: boolean) => void;
};

export function Checkout({ plan, onBusy }: CheckoutProps) {
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [attempt, setAttempt] = useState<(Attempt & { planId: string }) | null>(
    null,
  );
  const [scenario, setScenario] = useState<Scenario>("pending");
  const inFlight = useRef(false);
  const resultPanel = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const result = attempt?.planId === plan.id ? attempt : null;
  const busy = result?.status === "loading";

  // Uma tentativa só descreve o plano enviado. Os campos continuam no formulário.
  if (attempt && attempt.planId !== plan.id) setAttempt(null);

  function show(next: Attempt) {
    setAttempt({ ...next, planId: plan.id });
    requestAnimationFrame(() => resultPanel.current?.focus());
  }

  function edit() {
    setAttempt(null);
    requestAnimationFrame(() =>
      formRef.current?.querySelector("input")?.focus(),
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || result) return;
    const form = event.currentTarget;
    const parsed = customerSchema.safeParse(
      Object.fromEntries(new FormData(form)),
    );
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email")
          next[field] ??= issue.message;
      }
      setErrors(next);
      form
        .querySelector<HTMLInputElement>(
          next.name ? "#customer-name" : "#customer-email",
        )
        ?.focus();
      return;
    }

    const order = createOrder(plan.id, parsed.data);
    inFlight.current = true;
    onBusy(true);
    setErrors({});
    setAttempt({ status: "loading", planId: plan.id });
    try {
      show(await initiate(order, demoTransport(scenario)));
    } finally {
      inFlight.current = false;
      onBusy(false);
    }
  }

  function fillExample() {
    const fields = formRef.current?.elements;
    if (!fields) return;
    for (const [name, value] of Object.entries({
      name: "Ana Souza",
      email: "ana@example.com",
    })) {
      const field = fields.namedItem(name);
      if (field instanceof HTMLInputElement) field.value = value;
    }
    setErrors({});
  }

  return (
    <section
      id="checkout"
      aria-labelledby="checkout-title"
      className="min-w-0 border-t border-outline-variant pt-8 lg:pt-12"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div id="checkout-title">
          <SectionHeading eyebrow="Checkout">
            Finalize seu pedido
          </SectionHeading>
        </div>
        <Badge dot>Demonstração local • Sem cobrança real</Badge>
      </div>
      <noscript>Ative o JavaScript para testar a simulação de Pix.</noscript>
      <form
        method="post"
        ref={formRef}
        noValidate
        onSubmit={submit}
        onInput={(event) => {
          const input = event.target;
          if (!(input instanceof HTMLInputElement)) return;
          const field = input.name;
          if ((field === "name" || field === "email") && errors[field]) {
            setErrors({ ...errors, [field]: undefined });
          }
        }}
        className="grid items-start gap-6 lg:grid-cols-12"
      >
        <div className="grid min-w-0 gap-4 lg:col-span-7">
          <Card className="grid gap-4">
            <CustomerFields errors={errors} disabled={!!result} />
            <div className="flex flex-wrap items-center justify-between gap-2 text-body-md">
              <p className="text-on-surface-variant">
                Use apenas dados fictícios.
              </p>
              {!result && (
                <button
                  type="button"
                  onClick={fillExample}
                  className="cursor-pointer py-1 text-label-lg text-primary underline underline-offset-4"
                >
                  Preencher exemplo
                </button>
              )}
            </div>
          </Card>
          <Card>
            <h3 className="text-headline-sm">Forma de pagamento</h3>
            <div className="mt-4 flex items-center gap-3 rounded-control border border-secondary bg-surface-container-low p-4">
              <Icon name="pix" className="size-7 text-secondary" />
              <div className="flex-1">
                <p className="text-title-md">Pix</p>
                <p className="text-body-md text-on-surface-variant">
                  Simulação sem QR Code ou transferência.
                </p>
              </div>
              <Icon name="check" className="size-5 text-secondary" />
            </div>
            <div className="mt-5 grid gap-2">
              <label htmlFor="scenario" className="text-label-lg">
                Cenário de teste
              </label>
              <select
                id="scenario"
                disabled={!!result}
                value={scenario}
                onChange={(event) =>
                  setScenario(event.target.value as Scenario)
                }
                className="min-h-11 w-full rounded-control border border-outline bg-surface-container-lowest px-3 text-body-lg"
              >
                {Object.entries(scenarios).map(([key, label]) => (
                  <option value={key} key={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </Card>
        </div>
        <div className="min-w-0 lg:sticky lg:top-6 lg:col-span-5">
          <OrderSummary course={course} plan={plan}>
            <ul className="grid gap-2 text-body-md">
              {plan.benefits
                .filter((item) => item.included)
                .map((item) => (
                  <li key={item.text} className="flex items-start gap-2">
                    <Icon name="check" className="mt-1 text-secondary" />
                    {item.text}
                  </li>
                ))}
            </ul>
            {!result || busy ? (
              <>
                <Button type="submit" isLoading={busy}>
                  {busy ? (
                    "Iniciando simulação…"
                  ) : (
                    <>
                      Simular Pix de <Price cents={plan.cents} />
                      <Icon name="arrow" />
                    </>
                  )}
                </Button>
                <p role="status" className="sr-only">
                  {busy && "Iniciando simulação"}
                </p>
              </>
            ) : (
              <div
                ref={resultPanel}
                tabIndex={-1}
                className="grid gap-3 rounded-card"
                aria-label="Resultado da demonstração"
                role="group"
              >
                <PaymentStatus status={result.status} mode="demo">
                  <p className="text-body-md">
                    {result.status === "pending" &&
                      "Pix iniciado em demonstração. Nenhuma transferência será realizada."}
                    {result.status === "success" &&
                      "Esta é uma prévia da confirmação. Nenhum valor foi pago e nenhum acesso foi emitido."}
                    {result.status === "declined" &&
                      "A tentativa foi recusada no cenário escolhido. Volte ao pedido para testar outro resultado."}
                    {result.status === "cancelled" &&
                      "A simulação terminou. Seus dados continuam no formulário."}
                    {"message" in result && result.message}
                  </p>
                </PaymentStatus>
                {result.status === "pending" ? (
                  <Button
                    variant="outline"
                    onClick={() => show({ status: "cancelled" })}
                  >
                    Cancelar simulação
                  </Button>
                ) : (
                  <Button onClick={edit}>
                    {result.status === "unknown"
                      ? "Encerrar demonstração"
                      : "Voltar ao pedido"}
                  </Button>
                )}
              </div>
            )}
            {!busy && (
              <a
                href="#planos"
                className="justify-self-center text-label-lg text-primary underline underline-offset-4"
              >
                Alterar plano
              </a>
            )}
          </OrderSummary>
        </div>
      </form>
    </section>
  );
}
