import { createOrder, initiate } from "../src/payment/contract";

// Teste manual isolado do bundle web. Não atende requisições do navegador.
async function checkGateway() {
  const token = process.env.JSF_STAGING_TOKEN?.trim();
  if (!token) {
    console.error(
      "Preencha JSF_STAGING_TOKEN em devpass/.env para testar o staging.",
    );
    process.exitCode = 1;
    return;
  }

  const order = createOrder("pro", {
    name: "Cliente Teste",
    email: "teste@example.com",
  });
  const result = await initiate(order, (body) =>
    fetch("https://www.juntosefaz.com.br/gateway/api/v1/payments", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),
  );

  if ("message" in result) {
    console.error(result.message);
    process.exitCode = 1;
  } else {
    console.log("Resposta simulada do staging validada.", result.status);
  }
}

void checkGateway();
