import type { Metadata } from "next";
import { Badge, ButtonLink, Footer, Header, Icon, Price } from "../components";
import report from "./results.json";

export const metadata: Metadata = {
  title: "Testes da gateway | DevPass",
  description:
    "Resultados dos testes de contrato da DevPass no staging da Juntos Se Faz.",
};

const scenarios: Record<string, [string, string]> = {
  pending: [
    "Criação de Pix",
    "O primeiro envio foi feito sem definir o status. A API informou que o pedido está pendente.",
  ],
  approved: [
    "Aprovação simulada",
    "O teste solicitou o cenário approved para verificar a resposta de sucesso.",
  ],
  declined: [
    "Recusa simulada",
    "O teste solicitou o cenário declined para verificar como a API sinaliza uma recusa.",
  ],
  failed: [
    "Falha simulada",
    "O teste solicitou o cenário failed. O HTTP 201 indica que a API gerou a resposta, mesmo com falha simulada no pagamento.",
  ],
  cancelled: [
    "Cancelamento simulado",
    "O teste usou o ID da criação de Pix. O staging simula o cancelamento sem persistir alterações.",
  ],
};

const timestamp = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "medium",
  timeZone: "America/Sao_Paulo",
}).format(new Date(report.testedAt));

export default function GatewayReport() {
  return (
    <>
      <Header
        action={
          <ButtonLink variant="outline" href="/#checkout">
            <Icon name="arrow" className="rotate-180" /> Checkout
          </ButtonLink>
        }
      />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
        <p className="mb-2 font-mono text-mono-sm uppercase text-primary">
          Juntos Se Faz / Staging
        </p>
        <h1 className="text-display-lg-mobile md:text-display-lg">
          Testes da gateway
        </h1>
        <p className="mt-4 max-w-2xl text-on-surface-variant">
          Registro de chamadas autenticadas feitas pelo terminal. Os cenários
          são independentes e não movimentam dinheiro. Este relatório é separado
          da sua simulação no checkout.
        </p>

        <section
          aria-label="Resumo dos testes"
          className="my-7 grid gap-5 rounded-card bg-inverse-surface p-5 text-inverse-on-surface md:grid-cols-3 md:p-6"
        >
          <div>
            <p className="text-label-lg">Respostas validadas</p>
            <p className="mt-2 flex items-center gap-2 font-display text-headline-md">
              <Icon name="check" className="size-6 text-secondary-container" />
              {report.checks.length} de 5
            </p>
          </div>
          <div>
            <p className="text-label-lg">Plano Pro · Pix de teste</p>
            <p className="mt-2 font-display text-headline-md">
              <Price cents={Math.round(report.amount * 100)} />
            </p>
          </div>
          <div>
            <p className="text-label-lg">Execução em horário de Brasília</p>
            <time
              dateTime={report.testedAt}
              className="mt-3 block font-mono text-mono-md"
            >
              {timestamp}
            </time>
          </div>
        </section>

        <section aria-labelledby="checks">
          <h2 id="checks" className="mb-4 text-headline-sm">
            Respostas por cenário
          </h2>
          <div className="divide-y divide-outline-variant rounded-card border border-outline-variant bg-surface-container-lowest">
            {report.checks.map((check) => {
              const [label, explanation] = scenarios[check.status];
              const cancel = check.status === "cancelled";
              return (
                <details key={check.status} className="group">
                  <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-3 p-4 hover:bg-surface-container-low md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:p-5 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-2 text-title-md">
                      <Icon name="check" className="text-secondary" />
                      {label}
                    </span>
                    <span className="justify-self-start">
                      <Badge variant="neutral">{check.status}</Badge>
                    </span>
                    <span className="pl-6 font-mono text-mono-sm text-secondary md:pl-0">
                      HTTP {check.http}
                    </span>
                    <span className="flex items-center gap-3 font-mono text-mono-sm text-on-surface-variant">
                      {check.elapsedMs} ms
                      <Icon
                        name="chevron"
                        className="ml-auto group-open:rotate-180 md:hidden"
                      />
                    </span>
                    <Icon
                      name="chevron"
                      className="hidden group-open:rotate-180 md:block"
                    />
                  </summary>
                  <div className="grid gap-3 bg-surface-container-low p-4 text-body-md md:px-11 md:py-5">
                    <p>{explanation}</p>
                    <code className="break-all text-mono-md text-primary">
                      POST /payments{cancel && "/:id/cancel"}
                    </code>
                    <p className="font-mono text-mono-sm">
                      ID …{check.idSuffix} · simulated = true
                    </p>
                    {check.hasTestPix && (
                      <p>
                        O campo pix_code contém um código de teste sem valor de
                        pagamento.
                      </p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </section>
        <p className="mt-5 text-body-md text-on-surface-variant">
          As marcas verdes indicam que o retorno corresponde ao cenário
          esperado, inclusive nos testes de falha e recusa.{" "}
          <a
            className="font-semibold text-primary underline underline-offset-4"
            href="https://www.juntosefaz.com.br/gateway/docs"
          >
            Documentação da API
          </a>
        </p>
      </main>
      <Footer>Ambiente de teste • Nenhuma cobrança real</Footer>
    </>
  );
}
