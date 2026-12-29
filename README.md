# DevPass · Checkout do React Pro

Uma página responsiva para conhecer o curso, comparar planos e testar um checkout Pix com dados fictícios. A interface usa uma demonstração local identificada, sem cobranças. O teste autenticado da API de staging é separado e opcional.

![Página inicial da DevPass com a apresentação do curso e a ementa](devpass/docs/curso.png)

## Executar localmente

Use Node.js 22.18+ ou 24 LTS com npm.

```sh
cd devpass
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Escolha um plano, avance ao checkout e use **Preencher exemplo**. Pressione **Simular Pix** para conferir o valor, copiar o código fictício, inspecionar os dados técnicos ou cancelar a demonstração.

## Como conferir a integração

O link **Ver testes da gateway** abre o [relatório local](http://localhost:3000/gateway/) da última execução autenticada. Os cinco testes de staging da Juntos Se Faz cobrem criação, aprovação simulada, recusa, falha e cancelamento. Cada linha mostra o cenário solicitado e o resultado recebido. A página funciona sem credenciais.

O navegador usa um mock identificado. A API exige autenticação Bearer e respondeu HTTP 401 à consulta prévia de CORS do localhost. O teste autenticado roda no terminal, sem expor o token ao navegador. O [guia da aplicação](devpass/README.md) detalha a arquitetura, o arquivo de ambiente, os comandos e as limitações da integração.

[Resultado do Pix](devpass/docs/resultado.png) · [Relatório de staging](devpass/docs/gateway.png)

## Uso de IA

Usei o Google Stitch para criar o design, o ChatGPT para discutir a arquitetura e o Codex para implementar os componentes, as telas e o fluxo de checkout, além de preparar os testes e a documentação. O [relato de uso de IA e validação](devpass/README.md#uso-de-inteligência-artificial) detalha as etapas e os resultados.

[Ver checkout](devpass/docs/checkout.png) · [Ver versão móvel](devpass/docs/mobile.png) · [Consultar o contrato do pagamento](devpass/src/payment/contract.ts)
