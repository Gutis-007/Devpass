import { mkdir, writeFile } from "node:fs/promises";
import { CheckError, runChecks } from "./staging";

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

  const report = await runChecks((path, body) =>
    fetch("https://www.juntosefaz.com.br/gateway/api/v1" + path, {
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

  for (const check of report.checks) {
    console.log(check.status, check.http, check.elapsedMs + " ms");
  }
  const output = JSON.stringify(report, null, 2) + "\n";
  if (output.includes(token))
    throw new Error("Relatório contém valor restrito");
  await mkdir("src/app/gateway", { recursive: true });
  await writeFile("src/app/gateway/results.json", output);
  console.log(
    "Relatório atualizado. Para atualizar a exportação, execute npm run build.",
  );
}

checkGateway().catch((error: unknown) => {
  // Nunca registre cabeçalhos, JSON retornado ou a mensagem bruta do fetch.
  const reason =
    error instanceof CheckError
      ? error.message
      : "Verifique a conexão, a configuração e o contrato.";
  console.error(
    "Teste incompleto. O relatório anterior não foi atualizado.",
    reason,
  );
  process.exitCode = 1;
});
