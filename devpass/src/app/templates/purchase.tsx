"use client";

import { useState, type ReactNode } from "react";
import { course, plans } from "../catalog";
import {
  CheckoutBar,
  OrderSummary,
  PlanPicker,
  SectionHeading,
} from "../components";

export function Purchase({ children }: { children: ReactNode }) {
  const [planId, setPlanId] = useState(
    plans.find((plan) => plan.recommended)?.id ?? plans[0].id,
  );
  const plan = plans.find((item) => item.id === planId);
  if (!plan) return <p role="alert">Plano indisponível.</p>;

  return (
    <>
      <div className="grid min-w-0 gap-8 lg:gap-section">
        {children}
        <section id="planos" className="grid min-w-0 gap-5 lg:gap-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading eyebrow="Seleção de planos">
              <span className="lg:hidden">Escolha seu plano</span>
              <span className="hidden lg:inline">
                Escolha seu acesso ao React Pro
              </span>
            </SectionHeading>
            <p className="max-w-sm text-body-md text-on-surface-variant">
              Pagamento único, sem mensalidade. Todos os planos incluem o curso
              completo e o certificado digital.
            </p>
          </div>
          <PlanPicker plans={plans} selectedId={plan.id} onSelect={setPlanId} />
        </section>
        <CheckoutBar plan={plan} />
      </div>
      <section id="checkout">
        <OrderSummary course={course} plan={plan} />
      </section>
    </>
  );
}
