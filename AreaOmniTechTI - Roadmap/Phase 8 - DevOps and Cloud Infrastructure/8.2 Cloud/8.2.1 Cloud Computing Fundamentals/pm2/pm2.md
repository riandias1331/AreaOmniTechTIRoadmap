# PM2 — Guia Visual e Rápido para Rodar Node.js 24/7 🚀

**PM2** (Process Manager 2) é o gerenciador de processos mais usado no ecossistema Node.js para manter aplicações rodando continuamente em VMs, VPS ou containers. Este guia prático mostra instalação, comandos essenciais, exemplos e boas práticas.

---

## 🔥 Por que usar PM2
- Mantém a aplicação viva após logout/reboot
- Reinicia automaticamente em caso de crash
- Suporta múltiplas instâncias (cluster mode)
- Logs e rotação de logs integrados
- Monitoramento em tempo real (CPU, memória, restarts)
- Configuração central via `ecosystem.config.js`

---

## 1) Instalação
Instale globalmente na VM/servidor:

```bash
npm install -g pm2
# ou com yarn
yarn global add pm2

# verificar:
pm2 --version
```

---

## 2) Iniciando sua aplicação
Opções comuns para iniciar:

- Iniciando via `npm start` (mais comum):

```bash
pm2 start npm --name "minha-api" -- start
```

- Diretamente no arquivo principal (TS/JS):

```bash
pm2 start src/server.ts --name "minha-api"    # com ts-node
# ou se já compilou
pm2 start dist/server.js --name "minha-api"
```

- Melhor prática: usar `ecosystem.config.js` (organizado e versionável)

```javascript
module.exports = {
	apps: [
		{
			name: "minha-api",
			script: "npm",
			args: "start",
			instances: 1,          // 'max' para usar cluster
			exec_mode: "fork",    // 'cluster' para múltiplas instâncias
			watch: false,
			env: { NODE_ENV: "production" },
			env_development: { NODE_ENV: "development" }
		}
	]
}
```

Iniciar com:

```bash
pm2 start ecosystem.config.js
```

---

## 3) Comandos essenciais (resumo rápido)

| Comando | O que faz | Exemplo |
|---|---|---|
| `pm2 start <app>` | Inicia aplicação | `pm2 start npm --name api -- start` |
| `pm2 list` / `pm2 ls` | Lista processos | `pm2 list` |
| `pm2 logs <nome>` | Logs em tempo real | `pm2 logs minha-api` |
| `pm2 monit` | Monitor interativo (CPU/mem) | `pm2 monit` |
| `pm2 restart <nome>` | Reinicia processo | `pm2 restart minha-api` |
| `pm2 stop <nome>` | Para processo | `pm2 stop minha-apip` |
| `pm2 delete <nome>` | Remove da lista | `pm2 delete minha-api` |
| `pm2 save` | Salva lista para reboot | `pm2 save` |
| `pm2 startup` | Configura auto-start no boot | `pm2 startup` (cole o comando gerado)
| `pm2 flush` | Limpa logs | `pm2 flush` |
| `pm2 reload <nome>` | Reload sem downtime | `pm2 reload minha-api` |
| `pm2 show <nome>` | Mostra detalhes do processo | `pm2 show minha-api` |

---

## 4) Configurar auto-start no boot (exemplo)
```bash
pm2 startup
# O comando exibido deve ser executado com sudo, ex:
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u seu-usuario --hp /home/seu-usuario

# Salve os processos atuais para restaurar no boot:
pm2 save
```

Reinicie a VM e verifique com `pm2 list`.

---

## 5) Boas práticas para produção
- Use `ecosystem.config.js` para gerenciar apps em VCS
- Em produção: `watch: false`, `NODE_ENV: "production"`
- Rotação de logs: `pm2 install pm2-logrotate`
- Use `instances: "max"` e `exec_mode: "cluster"` se tiver múltiplos CPUs
- Para deploy zero-downtime: `pm2 reload <app>`

---

## 6) Estrutura recomendada do projeto
```
meu-projeto/
├── src/
├── ecosystem.config.js     # Config PM2
├── pm2/
│   ├── README-pm2.md      # Este guia
│   └── pm2-commands.md    # Lista rápida de comandos
└── package.json
```

---

## 7) Resumo rápido (cole no celular)
```bash
# Instalação
npm i -g pm2

# Start rápido
pm2 start npm --name "minha-api" -- start
pm2 save
pm2 startup  # cole o comando gerado
pm2 list
pm2 logs
```

---

Se quiser, eu posso:
- Gerar uma versão `pm2-commands.md` com apenas a tabela de comandos;
- Criar um `ecosystem.config.js` template ajustado ao seu projeto;
- Incluir instruções específicas para Docker / systemd.


