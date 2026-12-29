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

for (const width of [360, 1280]) {
  test(`resultado e relatório em ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 850 });
    // Substitui o clipboard para não tocar na área de transferência da máquina.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (value: string) => {
            document.body.dataset.copied = value;
          },
        },
      });
    });
    await page.goto("/#checkout");
    await page.getByRole("button", { name: "Preencher exemplo" }).click();
    await page.getByRole("button", { name: /Simular Pix/ }).click();
    const result = page.getByRole("group", {
      name: "Resultado da demonstração",
    });
    await expect(result).toBeFocused();
    await expect(result).toContainText("Pro");
    await expect(result).toContainText("99,90");
    const code = await result
      .getByLabel("Código Pix de demonstração")
      .inputValue();
    expect(code).toMatch(/^PIX-SEM-VALOR-DEMO-[A-F0-9]{10}$/);
    await result.getByRole("button", { name: "Copiar código" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-copied", code);
    await result.getByText("Dados técnicos da simulação").click();
    await expect(result.locator("pre")).toContainText("local_demo");
    await expect(result.locator("pre")).not.toContainText("ana@example.com");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page
      .locator("#checkout")
      .screenshot({ path: info.outputPath("resultado.png") });
    const newTab = page.waitForEvent("popup");
    await result.getByRole("link", { name: /Ver testes da gateway/ }).click();
    const report = await newTab;
    await report.setViewportSize({ width, height: 850 });
    await expect(report.getByRole("heading", { level: 1 })).toHaveText(
      "Testes da gateway",
    );
    await expect(report.locator("details")).toHaveCount(5);
    await report.locator("summary").first().click();
    await expect(report.getByText(/O primeiro envio/)).toBeVisible();
    await expect(report.locator("body")).not.toContainText("example.com");
    expect(
      await report.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await report.screenshot({
      path: info.outputPath("gateway.png"),
      fullPage: true,
    });
    for (const target of [page, report]) {
      const audit = await new AxeBuilder({ page: target })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      ).toEqual([]);
    }
    await report.close();
    await expect(result).toBeVisible();
    await result.getByRole("link", { name: "Alterar plano" }).click();
    await page.getByRole("radio", { name: /Starter/ }).check();
    await expect(result).toHaveCount(0);
    await expect(page.getByLabel("E-mail")).toHaveValue("ana@example.com");
    await expect(
      page.getByRole("button", { name: /Simular Pix/ }),
    ).toContainText("49,90");
  });
}
