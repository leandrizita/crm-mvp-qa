# CRM MVP: projeto de QA

CRM mínimo (funil de contatos) criado para demonstrar práticas de Quality Assurance.

## O que este projeto mostra
- [Plano de testes](docs/plano-de-testes.md) baseado em risco
- [Casos de teste](docs/casos-de-teste.md) rastreáveis até a automação
- [Relato de defeito](docs/bug-001.md)
- Testes de API (`node:test`) e E2E (Playwright)
- Integração contínua com GitHub Actions

## Como rodar (Node 20+)
    npm install
    npm start          # http://localhost:3000
    npm test           # testes de API
    npx playwright install chromium
    npm run test:e2e   # encerre o npm start antes

## Próximos passos
Corrigir o BUG-001, confirmar exclusão, persistir em banco e testar acessibilidade.
