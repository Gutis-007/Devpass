# DevPass · React Pro

Checkout de um curso fictício com escolha de plano, formulário de identificação e simulação de Pix. O projeto usa uma única página com três etapas, do catálogo à resposta do pagamento. A navegação e a validação funcionam no navegador.

**Modo da entrega** — Demonstração local. Não há cobrança, matrícula, QR Code pagável ou confirmação financeira. O teste da API de staging é independente da página.

[Curso no desktop](docs/curso.png) · [Curso no celular](docs/mobile.png) · [Checkout](docs/checkout.png)

## Executar

Use os comandos a partir de `devpass/`. A versão usada no desenvolvimento foi Node.js 22.17.1 com npm 10.9.2. Para uma instalação nova, prefira Node.js 22.18+ ou 24 LTS para atender aos requisitos das dependências de desenvolvimento.

```sh
npm ci
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). A demonstração funciona sem arquivo de ambiente. Para conferir a versão de produção, encerre o servidor de desenvolvimento e execute `npm run build` e `npm start`. A saída estática fica em `out/`. O servidor local apenas serve os arquivos exportados. Para hospedagem estática use a pasta de trabalho `devpass`, o comando `npm run build` e o diretório de publicação `out`.

## Percurso de avaliação

1. Abra a ementa e experimente os módulos com Enter. Em **Planos**, use as setas para alternar entre Starter (R$ 49,90), Pro (R$ 99,90) e Ultimate (R$ 149,90). Confira o valor no resumo.
2. No checkout, envie os campos vazios ou um endereço de e-mail incompleto. O foco volta para o primeiro campo com erro. Use **Preencher exemplo** para inserir dados fictícios.
3. Mantenha **Pagamento iniciado** e pressione **Simular Pix**. Durante a espera, planos e envio ficam bloqueados. Após a resposta pendente, use **Cancelar simulação** e **Voltar ao pedido**. Confira se os dados permanecem no formulário.
4. Escolha outro cenário e repita o envio. O cenário de sucesso apenas mostra uma prévia, sem liberar o curso. Recusa e falha permitem voltar ao pedido. A interrupção de conexão indica resultado desconhecido e não dispara reenvio.
5. Altere o plano depois de uma tentativa. O valor e os benefícios mudam e o resultado anterior não se aplica ao novo pedido. Recarregar a página reinicia o fluxo.

## Gateway Juntos Se Faz

A [referência de staging](https://www.juntosefaz.com.br/gateway/docs) descreve `POST /payments` com JSON e autenticação Bearer. A API gera respostas simuladas sem persistência. Consultar um ID depois não comprova uma transição. A página usa um transporte local explícito que reproduz o formato de resposta documentado.

**Limitação verificada em 29/12/2026.** Para a origem `http://localhost:3000`, a consulta prévia OPTIONS retornou HTTP 401, sem `Access-Control-Allow-Origin`. O navegador precisa dessa permissão antes do POST com Authorization. A documentação consultada também não identifica o token de conta como publicável. É possível repetir a verificação sem credenciais no PowerShell.

```powershell
curl.exe -i -X OPTIONS "https://www.juntosefaz.com.br/gateway/api/v1/payments" -H "Origin: http://localhost:3000" -H "Access-Control-Request-Method: POST" -H "Access-Control-Request-Headers: authorization,content-type"
```

O [enunciado](https://www.juntosefaz.com.br/testevagafrontend) restringe a integração a recursos oficiais de navegador, sem servidor próprio ou token privado exposto. A integração autenticada pelo navegador fica pendente de um recurso oficial compatível. Não há proxy, rota de API, banco de dados ou Swagger local. Não há link de API própria nem deploy público nesta entrega.

### Teste opcional do contrato com o serviço

1. Se o arquivo ainda não existir, copie `.env.example` para `.env` nesta pasta.
2. Preencha apenas `JSF_STAGING_TOKEN` com o token de staging, sem o prefixo Bearer. Mantenha o arquivo fora do Git. Não use `NEXT_PUBLIC_`, que incluiria o valor no JavaScript distribuído.
3. Execute `npm run test:gateway`. Esse comando faz uma chamada externa ao staging com cliente fictício, plano Pro e Pix. Não força aprovação e não imprime credenciais. Sem token, termina com instruções antes de acessar a rede.

O comando roda no terminal e termina após o teste. Ele não fornece uma API para a aplicação. Preencher a variável não muda o modo do navegador. O caminho autenticado depende de uma credencial válida e não foi validado nesta entrega.

## Organização

| Local | Responsabilidade |
| --- | --- |
| `src/app/catalog.ts` | Planos, preços inteiros em centavos, benefícios e prévia da ementa |
| `src/app/templates/productTemplate.tsx` | Composição da página estática |
| `src/app/templates/purchase.tsx` | Seleção do plano compartilhada com o checkout |
| `src/app/templates/checkout.tsx` | Eventos do formulário, bloqueio de envio, foco, erros e resultado |
| `src/app/components/` | Componentes React, acessibilidade, tipografia e formatação BRL |
| `src/payment/contract.ts` | Validação Zod de entradas e respostas, conversão para reais, tratamento de HTTP |
| `src/payment/demo.ts` | Respostas locais controladas, sem rede |
| `scripts/check-gateway.ts` | Teste opcional em Node com credencial de staging |

Next.js com App Router gera HTML estático. React mantém o estado local em memória. TypeScript descreve os dados e Zod verifica valores em tempo de execução. O tema do Tailwind CSS 4 fica em `src/app/globals.css`. Sora, Geist e Geist Mono são empacotadas localmente.

O navegador não é uma autoridade confiável para valores financeiros. Uma integração de produção precisaria de preços e confirmação validados pelo provedor ou por uma infraestrutura de confiança.

## Verificações

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Os testes unitários usam o módulo de testes do Node com tsx. O Playwright serve o build em `127.0.0.1:4387` e testa 360, 768 e 1280 px, teclado, duplo clique, erros, cancelamento e cenários locais. O axe verifica regras automatizadas de acessibilidade na página e no formulário com erros. Para usar o Chrome já instalado, substitua a instalação do Chromium por `$env:PLAYWRIGHT_CHANNEL = "chrome"` no PowerShell antes do teste. Nenhum desses testes precisa de token.

## Uso de inteligência artificial

- Google Stitch gerou as referências visuais para desktop e celular, o guia de estilos e a imagem do instrutor.
- ChatGPT auxiliou no planejamento e na interpretação do desafio. Codex implementou o tema, os componentes e a montagem das telas a partir do esboço do projeto, o fluxo da compra, o contrato, a demonstração, o teste de staging, os testes automatizados e a documentação.
- A revisão assistida incluiu a leitura da documentação da gateway, verificação do preflight, inspeção de capturas no Chrome, lint, checagem de tipos, testes unitários e de navegador e exportação estática. A verificação automática de acessibilidade cobre parte das regras e não substitui uma auditoria manual.
