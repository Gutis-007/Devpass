import { useEffect, useRef, useState } from "react";
import type { DemoResult } from "@/payment/demo";
import type { Plan } from "../course/plans";
import { PaymentStatus } from "./payment-status";
import Button from "../ui/button";
import { Card } from "../ui/card";
import { Icon } from "../ui/icons";
import { Price } from "../ui/typography";

function PixExample({ code }: { code: string }) {
  const [feedback, setFeedback] = useState("");
  const field = useRef<HTMLInputElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback("Código de demonstração copiado.");
    } catch {
      field.current?.select();
      setFeedback("Copie manualmente o texto selecionado.");
    }
  }

  return (
    <div className="grid gap-2">
      <label
        htmlFor="pix-code"
        className="flex items-center gap-2 text-label-lg"
      >
        <Icon name="pix" className="size-5 text-secondary" /> Código Pix de
        demonstração
      </label>
      <div className="flex min-w-0 flex-wrap gap-2">
        <input
          ref={field}
          id="pix-code"
          value={code}
          readOnly
          onFocus={(event) => event.target.select()}
          className="min-h-11 min-w-0 flex-[1_1_16rem] rounded-control border border-outline-variant bg-surface-container-low px-3 font-mono text-mono-sm"
        />
        <Button onClick={copy} className="grow">
          <Icon name="copy" />
          Copiar código
        </Button>
      </div>
      <p role="status" className="text-body-md text-secondary">
        {feedback}
      </p>
    </div>
  );
}

export function ReportLink() {
  return (
    <a
      href="/gateway/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-label-lg text-primary underline underline-offset-4"
    >
      Ver testes da gateway <span className="sr-only">(abre em nova aba)</span>
      <Icon name="arrow" className="-rotate-45" />
    </a>
  );
}

type Props = {
  plan: Plan;
  result: DemoResult;
  onCancel: () => void;
  onReturn: () => void;
};

export function PaymentResultPanel({
  plan,
  result,
  onCancel,
  onReturn,
}: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const { status, id, response } = result;
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start" });
  }, [status]);

  const technical = {
    source: "local_demo",
    attempt: id,
    state: status,
    response:
      status === "cancelled" ? { id, simulated: true, status } : response,
  };

  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="group"
      aria-label="Resultado da demonstração"
      className="grid min-w-0 items-start gap-5 rounded-card outline-none lg:grid-cols-12"
    >
      <Card className="grid gap-5 lg:col-span-7">
        <PaymentStatus status={status} mode="demo">
          <p className="text-body-md text-on-surface-variant">
            {status === "pending" &&
              "O Pix é fictício. Este código não pode ser pago e não exige nenhuma ação no banco."}
            {status === "success" &&
              "Esta é uma prévia da confirmação. Nenhum valor foi pago e nenhum acesso foi emitido."}
            {status === "declined" &&
              "A tentativa foi recusada no cenário escolhido. Volte ao pedido para testar outro resultado."}
            {status === "cancelled" &&
              "A simulação terminou. Seus dados continuam no formulário."}
            {"message" in result && result.message}
          </p>
        </PaymentStatus>
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-outline-variant py-4">
          <div>
            <p className="text-title-md">React Pro · Plano {plan.name}</p>
            <p className="text-body-md text-on-surface-variant">
              Pix • Pagamento único
            </p>
          </div>
          <p className="font-display text-headline-md">
            <Price cents={plan.cents} />
          </p>
        </div>
        {status === "pending" && response?.pix_code && (
          <PixExample code={response.pix_code} />
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {status === "pending" ? (
            <Button variant="outline" onClick={onCancel}>
              Cancelar simulação
            </Button>
          ) : (
            <Button onClick={onReturn}>
              {status === "unknown"
                ? "Encerrar demonstração"
                : "Voltar ao pedido"}
            </Button>
          )}
          <a
            href="#planos"
            className="text-label-lg text-primary underline underline-offset-4"
          >
            Alterar plano
          </a>
        </div>
      </Card>
      <div className="grid min-w-0 gap-4 lg:col-span-5">
        <Card className="grid gap-3">
          <h3 className="text-headline-sm">Detalhes da tentativa</h3>
          <div className="flex flex-wrap justify-between gap-2 text-body-md">
            <span>ID local</span>
            <code className="text-mono-md">{id}</code>
          </div>
          <details className="group border-t border-outline-variant pt-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-label-lg text-primary">
              Dados técnicos da simulação
              <Icon name="chevron" className="group-open:rotate-180" />
            </summary>
            <pre className="mt-3 whitespace-pre-wrap break-all rounded-control bg-inverse-surface p-4 text-mono-sm text-inverse-on-surface">
              {JSON.stringify(technical, null, 2)}
            </pre>
          </details>
        </Card>
        <Card variant="muted" className="grid justify-items-start gap-2">
          <p className="font-mono text-mono-sm uppercase text-secondary">
            Juntos Se Faz / Staging
          </p>
          <p className="text-body-md">
            Confira as respostas da API em testes autenticados, executados
            separadamente desta simulação.
          </p>
          <ReportLink />
        </Card>
      </div>
    </div>
  );
}
