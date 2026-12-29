import { z } from "zod";
import { createOrder, parsePayment } from "../src/payment/contract";

// Mensagens construídas aqui são seguras para o terminal, sem conteúdo da resposta.
export class CheckError extends Error {}

const cancellation = z.object({
  type: z.literal("payments"),
  environment: z.literal("staging"),
  simulated: z.literal(true),
  id: z.string(),
  status: z.literal("cancelled"),
});

const simulations = ["pending", "approved", "declined", "failed"] as const;
type Expected = (typeof simulations)[number] | "cancelled";
type Check = {
  status: Expected;
  http: number;
  elapsedMs: number;
  idSuffix: string;
  hasTestPix: boolean;
};

type Post = (path: string, payload: object) => Promise<Response>;

export async function runChecks(post: Post) {
  const order = createOrder("pro", {
    name: "Cliente Teste",
    email: "teste@example.com",
  });
  const checks: Check[] = [];
  let pendingId = "";

  async function request(path: string, payload: object, expected: number) {
    const start = performance.now();
    const response = await post(path, payload);
    if (response.status !== expected) {
      throw new CheckError(`HTTP ${response.status}, esperado ${expected}`);
    }
    const body: unknown = await response.json();
    return {
      body,
      http: response.status,
      elapsedMs: Math.round(performance.now() - start),
    };
  }

  for (const status of simulations) {
    // A primeira requisição não sugere um resultado à API.
    const payload = status === "pending" ? order : { ...order, status };
    const { body, http, elapsedMs } = await request("/payments", payload, 201);
    const payment = parsePayment(order, body);
    if (
      !payment ||
      payment.status !== status ||
      !/^payments_[a-zA-Z0-9_-]{6,80}$/.test(payment.id)
    ) {
      throw new CheckError("Resposta fora do contrato de pagamento");
    }
    const hasTestPix =
      payment.pix_code?.startsWith("SIMULATED_PIX_NOT_PAYABLE_") ?? false;
    if (status === "pending") {
      if (!hasTestPix)
        throw new CheckError("Pix de teste ausente ou inesperado");
      pendingId = payment.id;
    }
    // Somente campos permitidos entram no relatório distribuído.
    checks.push({
      status,
      http,
      elapsedMs,
      idSuffix: payment.id.slice(-6),
      hasTestPix,
    });
  }

  const { body, http, elapsedMs } = await request(
    `/payments/${pendingId}/cancel`,
    { reason: "teste" },
    200,
  );
  const cancel = cancellation.safeParse(body);
  if (!cancel.success || cancel.data.id !== pendingId) {
    throw new CheckError("Resposta fora do contrato de cancelamento");
  }
  checks.push({
    status: "cancelled",
    http,
    elapsedMs,
    idSuffix: pendingId.slice(-6),
    hasTestPix: false,
  });

  return { testedAt: new Date().toISOString(), amount: order.amount, checks };
}
