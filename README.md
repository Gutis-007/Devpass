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

Abra [localhost:3000](http://localhost:3000). Para testar rapidamente, escolha um plano, avance ao checkout e use **Preencher exemplo**. Altere o cenário para explorar os possíveis resultados.

O [guia da aplicação](devpass/README.md) reúne arquitetura, testes, configuração da variável de staging, limitações da gateway e uso de IA. O design foi criado com Google Stitch, com apoio de ChatGPT e Codex no planejamento, implementação, documentação e validação.

[Ver checkout](devpass/docs/checkout.png) · [Ver versão móvel](devpass/docs/mobile.png) · [Consultar o contrato do pagamento](devpass/src/payment/contract.ts)
