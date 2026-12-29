import { useId, type ReactNode } from "react";
import { Badge } from "../ui/badge";
import { ButtonLink } from "../ui/button";
import { Card } from "../ui/card";
import { Icon } from "../ui/icons";
import { Price } from "../ui/typography";

export type Plan = {
  id: string;
  name: string;
  cents: number;
  label?: string;
  recommended?: boolean;
  benefits: { text: string; included: boolean }[];
};

type PlanCardProps = {
  plan: Plan;
  selected: boolean;
  onSelect: (id: string) => void;
  name?: string;
};

export function PlanCard({
  plan,
  selected,
  onSelect,
  name = "plan",
}: PlanCardProps) {
  const id = useId();
  return (
    <div
      className={`relative rounded-card has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary ${plan.recommended ? "order-first lg:order-none" : ""}`}
    >
      <input
        type="radio"
        name={name}
        value={plan.id}
        checked={selected}
        aria-labelledby={id}
        aria-describedby={id + "-price"}
        className="peer absolute inset-0 size-full cursor-pointer opacity-0"
        onChange={() => onSelect(plan.id)}
      />
      <Card
        variant={selected ? "featured" : "default"}
        className="flex h-full flex-col gap-5 transition-colors duration-state peer-hover:border-primary"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-headline-sm">{plan.name}</span>
          {plan.recommended ? (
            <Badge>Mais escolhido</Badge>
          ) : (
            <span className="font-mono text-mono-sm text-on-surface-variant">
              {plan.label}
            </span>
          )}
        </div>
        <div id={id + "-price"} className="flex flex-wrap items-baseline gap-2">
          <span className="font-display text-headline-lg">
            <Price cents={plan.cents} />
          </span>
          <span className="text-body-md text-on-surface-variant">
            pagamento único
          </span>
        </div>
        <ul className="grid gap-2 border-t border-outline-variant pt-3 text-body-md">
          {plan.benefits.map(({ text, included }) => (
            <li
              key={text}
              className={`items-start gap-2 ${included ? "flex" : "hidden text-on-surface-variant lg:flex"}`}
            >
              <Icon
                name={included ? "check" : "minus"}
                className={included ? "mt-1 text-secondary" : "mt-1"}
              />
              <span>
                <span className="sr-only">
                  {included ? "Incluído" : "Não incluído"} —{" "}
                </span>
                {text}
              </span>
            </li>
          ))}
        </ul>
        <span
          id={id}
          className={`mt-auto rounded-control border px-3 py-3 text-center text-label-lg ${
            selected
              ? "border-primary bg-primary text-on-primary"
              : "border-outline-variant bg-surface-container-low text-on-surface"
          }`}
        >
          {selected
            ? `Plano ${plan.name} selecionado`
            : `Selecionar ${plan.name}`}
        </span>
      </Card>
    </div>
  );
}

export function PlanPicker({
  plans,
  selectedId,
  onSelect,
  name,
  disabled,
}: {
  plans: Plan[];
  selectedId: string;
  onSelect: PlanCardProps["onSelect"];
  name?: string;
  disabled?: boolean;
}) {
  return (
    <fieldset disabled={disabled} className="min-w-0 disabled:opacity-60">
      <legend className="sr-only">Escolha seu plano</legend>
      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            selected={selectedId === plan.id}
            name={name}
            onSelect={onSelect}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function CheckoutBar({
  plan,
  action,
}: {
  plan: Plan;
  action?: ReactNode;
}) {
  return (
    <aside className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant bg-surface-container-lowest px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:-mx-6 md:px-6 lg:static lg:mx-0 lg:rounded-card lg:border lg:bg-surface-container-low lg:py-4">
      <div
        className="flex items-center gap-3"
        aria-live="polite"
        aria-atomic="true"
      >
        <Icon name="shield" className="hidden size-5 text-secondary lg:block" />
        <div>
          <p className="text-label-sm lg:text-title-md">
            Plano {plan.name}
            <span className="block font-display text-headline-sm lg:ml-2 lg:inline lg:font-sans lg:text-title-md">
              <Price cents={plan.cents} />
            </span>
          </p>
          <p className="hidden text-body-md text-on-surface-variant lg:block">
            Produto digital • Sem frete
          </p>
        </div>
      </div>
      {action ?? (
        <ButtonLink href="#checkout">
          <span className="lg:hidden">Ir para checkout</span>
          <span className="hidden lg:inline">
            Comprar plano {plan.name} — <Price cents={plan.cents} />
          </span>
          <Icon name="arrow" />
        </ButtonLink>
      )}
    </aside>
  );
}
