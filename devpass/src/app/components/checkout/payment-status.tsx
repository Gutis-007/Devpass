import type { ReactNode } from "react";
import { Icon } from "../ui/icons";

const states = {
  loading: "Iniciando pagamento…",
  started: "Pagamento iniciado",
  pending: "Pagamento iniciado • Pendente",
  success: "Pagamento aprovado",
  declined: "Pagamento recusado",
  failed: "Falha no pagamento",
  cancelled: "Pagamento cancelado",
  unknown: "Verifique o pagamento antes de tentar novamente",
};

export type PaymentState = keyof typeof states;

export function PaymentStatus({
  status,
  mode,
  children,
}: {
  status: PaymentState;
  mode: "demo" | "sandbox";
  children?: ReactNode;
}) {
  const error = status === "failed" || status === "declined";
  const title =
    status === "success" && mode === "demo"
      ? "Exemplo de tela de sucesso"
      : states[status];

  return (
    <div className="grid gap-3">
      <p className="text-label-sm text-on-surface-variant">
        {mode === "demo" ? "Demonstração local" : "Sandbox"} • Sem cobrança real
      </p>
      <div
        role={error ? "alert" : "status"}
        aria-atomic="true"
        className={`flex items-center gap-3 ${error ? "text-error" : status === "success" ? "text-secondary" : "text-on-surface"}`}
      >
        <Icon
          name={
            error || status === "cancelled"
              ? "cross"
              : status === "success"
                ? "check"
                : "clock"
          }
          className="size-7"
        />
        <h3 className="text-headline-sm md:text-headline-md">{title}</h3>
      </div>
      {children}
    </div>
  );
}
