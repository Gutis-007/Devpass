import assert from "node:assert/strict";
import test from "node:test";
import { runChecks } from "../scripts/staging";
import { createOrder, customerSchema, initiate } from "../src/payment/contract";

const customer = { name: "  José Silva  ", email: " teste@example.com " };
const order = createOrder("pro", customer);
const body = {
  ...order,
  status: "approved",
  id: "payments_demo",
  type: "payments",
  environment: "staging",
  simulated: true,
};

test("seleção usa o catálogo e converte centavos uma única vez", () => {
  assert.equal(createOrder("starter", customer).amount, 49.9);
  assert.equal(order.amount, 99.9);
  assert.equal(createOrder("ultimate", customer).amount, 149.9);
  assert.throws(() => createOrder("desconhecido", customer));
  assert.equal(order.name, "José Silva");
  assert.equal(order.email, "teste@example.com");
  assert.ok(!("status" in order));
});

test("dados inválidos impedem a criação", () => {
  for (const invalid of [
    { name: "   " },
    { name: "123" },
    { email: "teste@" },
  ]) {
    assert.equal(
      customerSchema.safeParse({ ...customer, ...invalid }).success,
      false,
    );
  }
});

test("um HTTP 201 ainda exige validação do conteúdo e do pedido", async () => {
  for (const diff of [
    { amount: 1 },
    { status: "paid" },
    { environment: "production" },
    { simulated: false },
    { id: "" },
    { method: "card" },
    { reference: "outro" },
    { currency: "USD" },
  ]) {
    const result = await initiate(order, async () =>
      Response.json({ ...body, ...diff }, { status: 201 }),
    );
    assert.equal(result.status, "unknown");
  }
  const malformed = await initiate(
    order,
    async () => new Response("?", { status: 201 }),
  );
  assert.equal(malformed.status, "unknown");
});

test("distingue retorno pendente, aprovação de teste, recusa e falha", async () => {
  for (const [status, expected] of Object.entries({
    pending: "pending",
    approved: "success",
    declined: "declined",
    failed: "failed",
  })) {
    const result = await initiate(order, async () =>
      Response.json({ ...body, status }, { status: 201 }),
    );
    assert.equal(result.status, expected);
  }
});

test("erros conhecidos não vazam a resposta do serviço", async () => {
  for (const status of [400, 401, 422, 429, 503]) {
    const result = await initiate(
      order,
      async () => new Response("interno", { status }),
    );
    assert.equal(result.status, "failed");
    assert.doesNotMatch(result.message, /interno/);
  }
});

test("não repete uma chamada com resultado incerto", async () => {
  let calls = 0;
  const result = await initiate(order, async () => {
    calls++;
    throw new Error("timeout");
  });
  assert.equal(result.status, "unknown");
  assert.equal(calls, 1);
});

test("relatório registra só resultados validados e omite dados pessoais, ID completo e Pix", async () => {
  const id = "payments_1234567890abcdef";
  const result = await runChecks(async (path, payload) => {
    const cancel = path.endsWith("/cancel");
    if (cancel) assert.equal(path, "/payments/" + id + "/cancel");
    return Response.json(
      {
        ...body,
        id,
        status: cancel
          ? "cancelled"
          : "status" in payload
            ? payload.status
            : "pending",
        pix_code: "SIMULATED_PIX_NOT_PAYABLE_" + id,
        extra: "valor-restrito",
      },
      { status: cancel ? 200 : 201 },
    );
  });
  assert.deepEqual(
    result.checks.map((c) => c.status),
    ["pending", "approved", "declined", "failed", "cancelled"],
  );
  assert.equal(result.checks[0].idSuffix, "abcdef");
  assert.doesNotMatch(
    JSON.stringify(result),
    /example.com|José|payments_|valor-restrito|NOT_PAYABLE/,
  );
});

test("o relatório rejeita cenário incorreto, código Pix inesperado e erro HTTP", async () => {
  const id = "payments_123456";
  await assert.rejects(
    runChecks(async () => Response.json({ ...body, id }, { status: 201 })),
    /contrato/,
  );
  await assert.rejects(
    runChecks(async () =>
      Response.json(
        { ...body, id, status: "pending", pix_code: "outro" },
        { status: 201 },
      ),
    ),
    /Pix de teste/,
  );
  await assert.rejects(
    runChecks(async () => new Response("interno", { status: 401 })),
    /HTTP 401/,
  );
});
