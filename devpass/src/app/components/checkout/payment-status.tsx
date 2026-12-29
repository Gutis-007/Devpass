import type { ReactNode } from "react";
import { Badge } from "../ui/badge";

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
    <div className="grid justify-items-start gap-3 rounded-card border border-outline-variant bg-surface-container-low p-4">
      <Badge variant="neutral">
        {mode === "demo" ? "Demonstração local" : "Sandbox"} • Sem cobrança real
      </Badge>
      <div role={error ? "alert" : "status"} aria-atomic="true">
        <p
          className={`text-title-md ${error ? "text-error" : status === "success" ? "text-secondary" : "text-on-surface"}`}
        >
          {title}
        </p>
      </div>
      {children}
    </div>
  );
}
