# Teste ponta a ponta

Precisa do Playwright (`npm i -D playwright`) e de um build servido em `http://localhost:4173/DOOM-PROTOCOL/`:

```bash
npm run build && npx vite preview --port 4173 &
node e2e/e2e.cjs
```

`E2E_URL` troca o endereço e `E2E_SHOTS` escolhe a pasta dos prints. `esperado.json` guarda título e nº de cards de cada módulo.
