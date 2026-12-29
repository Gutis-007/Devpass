"use client";

import { useState, type ReactNode } from "react";
import { plans } from "../catalog";
import { CheckoutBar, PlanPicker, SectionHeading } from "../components";
import { Checkout } from "./checkout";
import type { Attempt } from "@/payment/demo";

export function Purchase({ children }: { children: ReactNode }) {
  const [attempt, setAttempt] = useState<Attempt>(null);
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
          <PlanPicker
            plans={plans}
            selectedId={plan.id}
            onSelect={(id) => {
              setAttempt(null);
              setPlanId(id);
            }}
            disabled={attempt?.status === "loading"}
          />
        </section>
        <CheckoutBar plan={plan} />
      </div>
      <Checkout plan={plan} attempt={attempt} setAttempt={setAttempt} />
    </>
  );
}
