# Rian Hub (React + Vite + Electron)

## Desenvolvimento
```
npm install
npm run electron:dev     # Vite + Electron com hot reload
npm run dev              # só no navegador (localhost:5173)
```

## Testar o build dentro do Electron
```
npm run electron:start
```

## Gerar instalador / portátil (Windows)
```
npm run electron:build   # saída em release/
```

## Atalhos
- Ctrl+H: Início | Alt+← / Alt+→: voltar / avançar | Ctrl+R: recarregar | F11: tela cheia

## Estrutura
- `electron/main.cjs` – processo principal (janela, menu, links externos)
- `src/` – Home em React
- `public/` – Routine_habits.html, Areatiomnitech.html, Finance.html (copiados para dist no build)
