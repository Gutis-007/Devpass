import { z } from "zod";
import { plans } from "../app/catalog";

export const customerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo.")
    .max(100, "Use até 100 caracteres.")
    .regex(/\p{L}/u, "Informe um nome com letras."),
  email: z
    .string()
    .trim()
    .max(254, "Use até 254 caracteres.")
    .pipe(z.email("Confira o endereço de e-mail.")),
});

type Customer = z.infer<typeof customerSchema>;

export function createOrder(planId: string, customer: Customer) {
  const plan = plans.find((item) => item.id === planId);
  if (!plan) throw new Error("Plano inexistente.");
  return {
    amount: plan.cents / 100,
    currency: "BRL",
    method: "pix",
    reference: "devpass-" + plan.id,
    ...customerSchema.parse(customer),
  } as const;
}

export type Order = ReturnType<typeof createOrder>;
export type Transport = (order: Order) => Promise<Response>;

const responseSchema = z.object({
  id: z.string().trim().min(1),
  type: z.literal("payments"),
  environment: z.literal("staging"),
  simulated: z.literal(true),
  status: z.enum(["pending", "approved", "declined", "failed"]),
  amount: z.number().positive(),
  currency: z.literal("BRL"),
  method: z.literal("pix"),
  reference: z.string(),
  pix_code: z.string().optional(),
});

export function parsePayment(order: Order, body: unknown) {
  const parsed = responseSchema.safeParse(body);
  if (
    !parsed.success ||
    parsed.data.amount !== order.amount ||
    parsed.data.reference !== order.reference
  )
    return null;
  return parsed.data;
}

const messages: Record<number, string> = {
  400: "Revise os dados do pedido.",
  401: "A autenticação no ambiente de testes falhou.",
  422: "A plataforma recusou o valor do pedido.",
  429: "Muitas tentativas. Aguarde um minuto antes de tentar novamente.",
  503: "O ambiente de testes está indisponível. Tente mais tarde.",
};

export type PaymentResult =
  | { status: "pending" | "success" | "declined" }
  | { status: "failed" | "unknown"; message: string };

export async function initiate(
  order: Order,
  send: Transport,
): Promise<PaymentResult> {
  const uncertain = {
    status: "unknown",
    message:
      "Não foi possível confirmar o resultado. Verifique a tentativa antes de repetir o envio.",
  } as const;
  try {
    const response = await send(order);
    if (response.status !== 201) {
      const message = messages[response.status];
      return message ? { status: "failed", message } : uncertain;
    }
    const payment = parsePayment(order, await response.json());
    if (!payment) return uncertain;

    switch (payment.status) {
      case "approved":
        return { status: "success" };
      case "declined":
        return { status: "declined" };
      case "failed":
        return {
          status: "failed",
          message:
            "Não foi possível iniciar o Pix. Revise os dados e tente novamente.",
        };
      case "pending":
        return { status: "pending" };
    }
  } catch {
    // A perda da resposta não prova que o pagamento falhou.
    return uncertain;
  }
}
