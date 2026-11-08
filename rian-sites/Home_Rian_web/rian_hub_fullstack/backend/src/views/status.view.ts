const dot = (ok: boolean) => `<span style="color:${ok ? '#4f9e7a' : '#c75c5c'}">●</span> ${ok ? 'online' : 'offline'}`;

export const renderStatus = (s: { mongo: boolean; pg: boolean }): string => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rian Hub · API</title>
<style>
  body{background:#0b0d10;color:#e8edf2;font:16px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0}
  main{background:#12171d;border:1px solid #232b34;border-radius:18px;padding:32px 40px;min-width:320px}
  h1{margin:0 0 16px;font-size:1.3rem} li{list-style:none;margin:6px 0} ul{padding:0} small{color:#6f7e8f}
</style></head><body><main>
<h1>🏠 Rian Hub · API</h1>
<ul>
  <li>MongoDB (rotina · roadmap): ${dot(s.mongo)}</li>
  <li>Neon Postgres (finanças): ${dot(s.pg)}</li>
</ul>
<small>GET /api/health · /api/routine · /api/roadmap · /api/finance</small>
</main></body></html>`;
