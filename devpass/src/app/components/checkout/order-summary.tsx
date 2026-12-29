import type { ReactNode } from "react";
import type { Plan } from "../course/plans";
import { Card } from "../ui/card";
import { Price } from "../ui/typography";

export function OrderSummary({
  course,
  plan,
  children,
}: {
  course: string;
  plan: Plan;
  children?: ReactNode;
}) {
  return (
    <Card className="grid gap-5">
      <h3 className="text-headline-sm">Resumo do pedido</h3>
      <div>
        <p className="text-title-md">{course}</p>
        <p className="text-body-md text-on-surface-variant">
          Plano {plan.name} • Pagamento único
        </p>
      </div>
      <p className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant pt-4 text-title-md">
        Total
        <span className="font-display text-headline-md">
          <Price cents={plan.cents} />
        </span>
      </p>
      {children}
    </Card>
  );
}
