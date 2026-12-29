import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [360, 768, 1280]) {
  test(`curso e seleção responsiva em ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 840 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "React Pro",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.screenshot({ path: info.outputPath("curso.png") });
    await page.locator("summary").nth(1).click();
    await expect(page.getByText(/Separando estado/)).toBeVisible();
    await expect(page.getByText(/Ciclo de reconciliação/)).toBeHidden();
    await page
      .getByRole("link", { name: /Ver planos$|Escolher plano/ })
      .click();
    await expect(page.getByRole("radio", { name: /Pro/ })).toBeChecked();
    await page.getByRole("radio", { name: /Starter/ }).check();
    const submit = page.getByRole("button", { name: /Simular Pix/ });
    await expect(submit).toContainText("49,90");
    await page.keyboard.press("ArrowRight");
    await expect(submit).toContainText("99,90");
    await page.getByRole("radio", { name: /Ultimate/ }).check();
    await page.screenshot({ path: info.outputPath("planos.png") });
    await page.locator('a[href="#checkout"]').click();
    await expect(submit).toContainText("149,90");
    await expect(page.getByLabel("Nome completo")).toBeInViewport();
    // No layout de uma coluna, a identificação vem antes do resumo.
    if (width < 1024) await submit.scrollIntoViewIfNeeded();
    await expect(submit).toBeInViewport({ ratio: 0.95 });
    await expect(
      page.getByText("Total", { exact: false }).last(),
    ).toBeInViewport();
    await page.screenshot({ path: info.outputPath("checkout.png") });
    expect(errors).toEqual([]);
  });
}

test("validação, bloqueio durante o envio e cancelamento no celular", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/?status=success#checkout");
  await expect(page.getByText(/Exemplo de tela de sucesso/)).toHaveCount(0);
  const submit = page.getByRole("button", { name: /Simular Pix/ });
  const name = page.getByLabel("Nome completo");
  const email = page.getByLabel("E-mail");
  await name.fill("  ");
  await email.fill("x@");
  await submit.click();
  await expect(name).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await name.fill("Teste Pessoa");
  await submit.click();
  await expect(email).toBeFocused();
  await email.fill("teste@example.com");
  await submit.dblclick();
  await expect(page.getByRole("button", { name: /Iniciando/ })).toBeDisabled();
  await expect(page.getByRole("radio").first()).toBeDisabled();
  await expect(page.getByText("Pagamento iniciado • Pendente")).toBeVisible();
  await page.getByRole("button", { name: "Cancelar simulação" }).click();
  await expect(page.getByText("Pagamento cancelado")).toBeVisible();
  await page.getByRole("button", { name: "Voltar ao pedido" }).click();
  await expect(name).toHaveValue("Teste Pessoa");
  await expect(email).toHaveValue("teste@example.com");
  await expect(name).toBeFocused();
});

test("cenários locais não fazem solicitações de pagamento", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (req) => {
    if (req.method() === "POST" || req.url().includes("juntosefaz.com.br"))
      requests.push(req.method());
  });
  await page.goto("/#checkout");
  await page.getByRole("button", { name: "Preencher exemplo" }).click();
  for (const [scenario, title] of Object.entries({
    declined: "Pagamento recusado",
    failed: "Falha no pagamento",
    unknown: "Verifique o pagamento antes de tentar novamente",
    approved: "Exemplo de tela de sucesso",
  })) {
    await page.getByLabel("Cenário de teste").selectOption(scenario);
    await page.getByRole("button", { name: /Simular Pix/ }).click();
    await expect(
      page.getByRole("group", { name: "Resultado da demonstração" }),
    ).toContainText(title);
    await page
      .getByRole("button", { name: /Voltar ao pedido|Encerrar demonstração/ })
      .click();
  }
  expect(requests).toEqual([]);
});

test("acessibilidade da página inicial e do formulário com erros", async ({
  page,
}) => {
  await page.goto("/");
  const audit = async () => {
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  };
  await audit();
  await page.getByRole("button", { name: /Simular Pix/ }).click();
  await audit();
});
