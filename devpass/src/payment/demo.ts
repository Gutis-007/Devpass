import type { Transport } from "./contract";

export const scenarios = {
  pending: "Pagamento iniciado",
  approved: "Exemplo de sucesso",
  declined: "Pagamento recusado",
  failed: "Falha na solicitação",
  unknown: "Conexão interrompida",
};

export type Scenario = keyof typeof scenarios;

// Apenas uma resposta em memória. Não acessa a rede nem gera um Pix pagável.
export function demoTransport(scenario: Scenario): Transport {
  return async (order) => {
    await new Promise((resolve) => setTimeout(resolve, 750));
    if (scenario === "unknown") throw new Error("Sem resposta");
    return Response.json(
      {
        id: "payments_demo",
        type: "payments",
        environment: "staging",
        simulated: true,
        status: scenario,
        amount: order.amount,
        currency: order.currency,
        method: order.method,
        reference: order.reference,
      },
      { status: 201 },
    );
  };
}
