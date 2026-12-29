import { initiate, type Order, type PaymentResult } from "./contract";

export const scenarios = {
  pending: "Pagamento iniciado",
  approved: "Exemplo de sucesso",
  declined: "Pagamento recusado",
  failed: "Falha na solicitação",
  unknown: "Conexão interrompida",
};

export type Scenario = keyof typeof scenarios;

type LocalResponse = {
  id: string;
  status: Exclude<Scenario, "unknown">;
  reference: string;
  amount: number;
  currency: "BRL";
  method: "pix";
  simulated: true;
  pix_code?: string;
};

export type DemoResult = {
  id: string;
  response: LocalResponse | null;
} & (PaymentResult | { status: "cancelled" });

export type Attempt = DemoResult | { status: "loading" } | null;

export async function simulate(
  order: Order,
  scenario: Scenario,
): Promise<DemoResult> {
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  const id =
    "DEMO-" +
    Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();

  // O painel técnico recebe somente os campos sintéticos, sem identificação do cliente.
  const response: LocalResponse | null =
    scenario === "unknown"
      ? null
      : {
          id,
          status: scenario,
          reference: order.reference,
          amount: order.amount,
          currency: order.currency,
          method: order.method,
          simulated: true,
          ...(scenario === "pending" && { pix_code: "PIX-SEM-VALOR-" + id }),
        };

  const result = await initiate(order, async () => {
    await new Promise((resolve) => setTimeout(resolve, 750));
    if (!response) throw new Error("Sem resposta");
    return Response.json(
      { ...response, type: "payments", environment: "staging" },
      { status: 201 },
    );
  });
  return { ...result, id, response };
}
