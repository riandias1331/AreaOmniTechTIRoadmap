Cole o html
fazer o Work no padrão Hobbies (que você aprovou): useWorkCss() + CSS limpo, commit() otimista + mutate(), ctl() genérico com ↑↓✎✕, exportJson/importJson/restore, e back-end Mongo doc único /work.

1. Back-end — MongoDB
models/Work.model.ts
ts
import { Schema, model } from 'mongoose'

const workSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Work = model('Work', workSchema)
services/work.service.ts
ts
import { Work } from '../models/Work.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getWork = () => Work.findOne({ key: 'default' }, PROJECTION).lean()

export const saveWork = (data: unknown) =>
  Work.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()
controllers/work.Controller.ts
ts
import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/work.service'
import { HttpError } from '../utils/HttpError'

export const getWork = asyncHandler(async (_req, res) => {
  res.json(await service.getWork())
})

export const saveWork = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveWork(data))
})
routes.ts
ts
import * as work from '../controllers/work.Controller'

router.get('/work', work.getWork)
router.put('/work', work.saveWork)
2. Front-end — data/workDefaults.js
Espelha o DEF do HTML:

js
const L = (e, t, p, l, c, u, cc) => {
  const o = { e, t }
  if (p != null) o.p = p
  if (l != null) o.l = l
  if (c != null) o.c = c
  if (u != null) o.u = u
  if (cc != null) o.cc = cc
  return o
}

const DEF = {
  hero: {
    badge: '💼 AreaTIOmnitech · Dólar e Real',
    name: 'Work',
    tag: 'Freelas, produtos digitais e carreira em TI. Do primeiro real ao primeiro dólar, com plano, prospecção e constância.',
    chips: ['Web', 'Data', 'IA', 'Games', 'Cloud', 'Cybersecurity', 'Desktop', 'Mobile'],
  },
  stats: [
    { auto: 1, l: 'do plano concluído' },
    { v: 'US$ 10k+', l: 'meta mensal em 2036' },
    { v: '2–4h/dia', l: 'constância mínima' },
    { v: '8', l: 'áreas AreaTIOmnitech' },
  ],
  inc: { t: 'Renda: Real e Dólar', s: 'Registre ganhos em R$ e US$. A cotação e a meta são editáveis.', rate: 5.5, goal: 3000, items: [] },
  cs: {
    areas: {
      t: 'AreaTIOmnitech', s: 'Como ganhar dinheiro em cada área.',
      cards: [
        L('🌐', 'Web', null, ['Sites e landing pages para negócios locais', 'SaaS simples: agenda, CRM, relatórios', 'Manutenção mensal de sites', 'Freelas internacionais']),
        L('📊', 'Data', null, ['Dashboards: Power BI, Tableau, Looker', 'Templates no Gumroad e Etsy', 'Automação Excel → Python', 'Freelas de análise de dados']),
        L('🤖', 'IA', null, ['Chatbots e atendimento automático', 'APIs de IA e bots para negócios', 'IA para vendas e marketing', 'Apps de IA: Hugging Face Spaces, Gumroad']),
        L('🎮', 'Games', null, ['Jogos indie: Steam, Epic, Itch.io', 'Assets e plugins: Unity, Unreal, Godot', 'Modelos 3D, texturas e animações (Blender)', 'Mobile: jogos simples com anúncios']),
        L('☁️', 'Cloud', null, ['Deploy e setup de servidores (AWS, GCP, Azure)', 'Migração para a nuvem', 'Hospedagem gerenciada', 'Templates de infra no GitHub/Gumroad']),
        L('🔐', 'Cybersecurity', null, ['Pentest e testes básicos', 'Hardening e auditoria inicial', 'Consultoria LGPD simples', 'Ferramentas open source, cursos e e-books']),
        L('🖥️', 'Desktop', null, ['Sistemas internos para empresas', 'Automações e scripts', 'Programas nichados']),
        L('📱', 'Mobile', null, ['Apps no Google Play e Apple Store', 'Apps sob demanda: delivery, agendamento', 'MVPs e white-label', 'AdMob e compras in-app']),
      ],
    },
    carreira: {
      t: 'Carreira e negócios', s: 'Espaço para seus planos. Edite à vontade.',
      cards: [
        L('🚪', 'Plano para largar a CLT', 'Defina a renda mínima, a reserva financeira e a data-alvo.'),
        L('🆕', 'New Job', 'Vagas, candidaturas e entrevistas.'),
        L('🦂', 'BlackScorpion', 'Ideias, estrutura e próximos passos.'),
        L('📄', 'Contratos', 'Modelos de contrato, propostas e termos para freelas.'),
      ],
    },
    prospect: {
      t: 'Freelancer + Maps + IA', s: 'Achar clientes no Google Maps e usar IA para abordar e entregar mais rápido.',
      cards: [
        L('🗺️', '1. Google Maps', 'Busque "tipo de negócio + cidade".', ['Filtre por nota boa e site ruim ou inexistente', 'Sem WhatsApp, sem catálogo, fotos fracas', 'Anote cada lead no CRM abaixo']),
        L('🤖', '2. IA', 'Use IA para ganhar velocidade.', ['Diagnosticar o site e o perfil do lead', 'Escrever mensagem e proposta personalizadas', 'Gerar a primeira versão do site ou chatbot']),
        L('💬', '3. Abordagem', 'Mensagem curta no WhatsApp ou Instagram:', ['"Vi seu site, posso melhorar X e Y. Faço rápido e barato."']),
        L('📦', '4. Ofertas rápidas', null, ['Landing page', 'Site simples', 'Chatbot de atendimento', 'Manutenção mensal', 'Dashboard ou automação']),
        L('🔁', '5. Recorrência', 'Depois de fechar: transforme em mensalidade (manutenção, hospedagem, suporte) e peça indicação.'),
      ],
    },
    sites: {
      t: 'Sites freelancer e lojas', s: 'Onde vender serviços e produtos, por nível.',
      cards: [
        L('🟢', 'Workana', 'Iniciante: projetos em português.', null, ['Iniciante'], 'https://www.workana.com'),
        L('🟢', '99Freelas', 'Iniciante: mercado brasileiro.', null, ['Iniciante'], 'https://www.99freelas.com.br'),
        L('🟢', 'Freelancer.com', 'Iniciante: projetos internacionais.', null, ['Iniciante'], 'https://www.freelancer.com'),
        L('🟡', 'Fiverr', 'Intermediário: serviços por pacote, pagamento em dólar.', null, ['Intermediário'], 'https://www.fiverr.com', 'g'),
        L('🟡', 'Upwork', 'Intermediário: contratos por hora ou projeto.', null, ['Intermediário'], 'https://www.upwork.com', 'g'),
        L('🔴', 'Toptal', 'Avançado: rede de freelancers seniores.', null, ['Avançado'], 'https://www.toptal.com', 'p'),
        L('🔴', 'Gumroad', 'Produtos digitais, templates e assets.', null, ['Avançado'], 'https://gumroad.com', 'p'),
        L('🔴', 'Itch.io', 'Jogos indie e ferramentas para devs.', null, ['Avançado'], 'https://itch.io', 'p'),
        L('🔴', 'Unity Asset Store', 'Assets e plugins para Unity.', null, ['Avançado'], 'https://assetstore.unity.com', 'p'),
        L('🔴', 'Google Play Console', 'Publicar apps Android (taxa única de US$ 25).', null, ['Avançado'], 'https://play.google.com/console', 'p'),
        L('💳', 'Payoneer', 'Receber pagamentos internacionais.', null, ['Pagamentos'], 'https://www.payoneer.com'),
        L('📘', 'Hotmart', 'Cursos, e-books e infoprodutos.', null, ['Avançado'], 'https://hotmart.com', 'p'),
      ],
    },
    ideias: {
      t: '50 formas de ganhar em TI', s: 'Sem estoque. Ideias por categoria.',
      cards: [
        L('🧠', 'Serviços', null, ['Front-end, back-end e fullstack', 'Landing pages e sites para negócios locais', 'Manutenção de sites e ajustes em WordPress', 'Automação com scripts', 'Bots de Telegram e WhatsApp', 'Dashboards simples', 'Caçador de bugs']),
        L('💻', 'Produtos digitais', null, ['Templates de sites e dashboards', 'Temas e plugins WordPress', 'Scripts e APIs prontas', 'SaaS simples (mensalidade)', 'Extensão de navegador', 'Microprodutos e boilerplates']),
        L('📊', 'Dados e automação', null, ['Análise de dados para pequenas empresas', 'Automação com Python', 'Web scraping', 'Relatórios automatizados', 'Integração: Zapier e Make']),
        L('🤖', 'IA', null, ['Chatbots com IA', 'Integração OpenAI em sistemas', 'Prompts premium', 'Ferramentas no-code com IA', 'IA para atendimento ao cliente']),
        L('☁️', 'Cloud e infra', null, ['Hospedagem gerenciada', 'Setup e monitoramento de servidores', 'Migração para cloud', 'Deploy de apps']),
        L('🔐', 'Cybersecurity', null, ['Testes básicos de segurança', 'Hardening', 'Consultoria LGPD simples', 'Monitoramento de vulnerabilidades', 'Auditoria básica']),
        L('🎮', 'Games', null, ['Jogos simples mobile', 'Assets, mods e plugins de engines', 'Ferramentas para devs']),
        L('📱', 'Mobile e desktop', null, ['Apps simples de utilidade', 'Apps white-label', 'Programas desktop nichados', 'Sistemas internos para empresas', 'Revenda e customização de software']),
      ],
    },
    canais: {
      t: 'Canais sem estoque', s: 'TikTok Shop, Shopee, Amazon e ideias fora do óbvio.',
      cards: [
        L('🎵', 'TikTok Shop', null, ['Landing pages para produtos', 'Automatizar pedidos e bots de resposta', 'Dashboards de vendas', 'Afiliado: produto viral + vídeo simples + link']),
        L('🛒', 'Shopee', null, ['Afiliado Shopee', 'Dropshipping nacional', 'Scripts de precificação', 'Bots de atendimento']),
        L('📦', 'Amazon', null, ['Afiliado Amazon', 'Kindle: livros curtos', 'Ferramentas de análise para vendedores', 'Scripts para otimizar anúncios']),
        L('💡', 'Fora do óbvio', null, ['Newsletter tech paga', 'Comunidade fechada e mentoria', 'Cursos curtos e templates Notion', 'MicroSaaS e API nichada', 'Revenda de serviços e white-label SaaS']),
      ],
    },
    ia: {
      t: 'Hype: IA e computação quântica', s: 'Como aproveitar cada onda.',
      cards: [
        L('🚀', 'IA (agora)', 'Mercado consolidado e ainda em expansão.', ['Carreira: IA aplicada, TensorFlow, PyTorch, LangChain, OpenAI API', 'Empreender: SaaS com IA em saúde, educação, finanças', 'Participar de hackathons e comunidades', 'Investir: NVIDIA, Microsoft, Google, ETFs de tecnologia']),
        L('⚛️', 'Quântica (no radar)', 'Mais futuro que presente, mas com hype enorme.', ['Aprender qubits, superposição e entrelaçamento', 'Praticar com IBM Quantum, Qiskit e Cirq', 'Criar conteúdo simples no LinkedIn, GitHub e YouTube', 'Investir: IBM, Rigetti, IonQ, D-Wave, ETFs de quantum']),
        L('🔑', 'Estratégia', null, ['IA agora: projetos e freelas', 'Quântica no radar: base e conteúdo', 'União: Quantum Machine Learning']),
      ],
    },
    recursos: {
      t: 'Recursos de aprendizado', s: 'Gratuitos e recomendados.',
      cards: [
        L('🌐', 'Web e freelance', null, ['freeCodeCamp (Web Responsivo, JavaScript, React)', 'Alura, DIO e Rocketseat (cursos grátis)', 'Tutoriais de Chrome Extension no YouTube']),
        L('🤖', 'SaaS + IA', null, ['Next.js + Supabase + OpenAI API (free tier)']),
        L('📱', 'Mobile', null, ['Flutter (Google) ou React Native']),
        L('🎮', 'Unity e 3D', null, ['Unity Learn', 'Curso de Unity do freeCodeCamp', 'Canal Code Monkey', 'Blender (gratuito)']),
        L('☁️', 'Cloud, IA, Data e Cyber', null, ['AWS Skill Builder', 'CS50 AI (Harvard)', 'TryHackMe']),
        L('🛠️', 'Ferramentas', null, ['VS Code, Node.js, Git, Unity Hub', 'Cursor ou GitHub Copilot', 'Claude e ChatGPT para tirar dúvidas']),
      ],
    },
    dicas: {
      t: 'Estratégia e dicas', s: 'Brasil → dólar, impostos e consistência.',
      cards: [
        L('💵', 'Como ganhar por meta', null, ['Freelance: landing page em React (US$ 100–300)', 'Templates: Gumroad ou ThemeForest', 'Extensions: grátis + versão premium', 'SaaS com IA cobrando em dólar (Stripe)', 'Assets Unity: US$ 10–50 cada', 'Cloud: AWS Cloud Practitioner → deploy (US$ 50/h)']),
        L('⚖️', 'Legal no Brasil', null, ['Quando abrir MEI ou CNPJ', 'Custos, impostos e nota fiscal', 'Declarar renda do exterior', 'Payoneer + contador após o 1º US$ 1k']),
        L('🏆', 'Dicas de ouro', null, ['Inglês técnico é essencial para Upwork', 'Documentar tudo no GitHub e LinkedIn', 'IA como aliada: peça sempre boas práticas', 'Consistência > perfeição']),
        L('📝', 'Prompt de plano', 'Peça à IA: plano em 3 níveis (básico, intermediário, avançado) por semana até dezembro, com plataformas, MEI, ferramentas e marketing pessoal. Informe horas por dia e meta em R$.'),
      ],
    },
  },
  ck: {
    hoje: {
      t: 'Fazer hoje', s: 'Setup, primeira aula e rotina.',
      groups: [
        { n: 'Setup do ambiente', c: '#7fa9d0', tasks: [
          { t: 'Instalar VS Code, Node.js, Git e Unity Hub', d: 0 },
          { t: 'Criar contas: GitHub, Upwork, Fiverr, Unity ID', d: 0 },
          { t: 'Google Play Console (US$ 25, única vez)', d: 0 },
          { t: 'AWS Free Tier', d: 0 },
          { t: 'Apple Developer (US$ 99/ano, depois)', d: 0 },
        ]},
        { n: 'Primeira aula e portfólio', c: '#4f9e7a', tasks: [
          { t: 'freeCodeCamp: Design Responsivo (2–3h)', d: 0 },
          { t: 'Repositório rian-dias-portfolio no GitHub', d: 0 },
          { t: 'Colocar o primeiro projeto no portfólio', d: 0 },
        ]},
        { n: 'Rotina diária', c: '#e8b86b', tasks: [
          { t: '2–4 horas por dia (19h–23h)', d: 0 },
          { t: '50% estudo e 50% projeto real', d: 0 },
          { t: 'Codar com Cursor ou Copilot', d: 0 },
        ]},
      ],
    },
    d90: {
      t: 'Plano de 90 dias', s: 'Base, primeiros reais e escala.',
      groups: [
        { n: 'Fase 1: Base (0–30 dias)', c: '#7fa9d0', tasks: [
          { t: 'Escolher UMA área', d: 0 },
          { t: 'Estudar todos os dias', d: 0 },
          { t: 'Fazer 3 projetos simples', d: 0 },
          { t: 'Criar GitHub, LinkedIn e portfólio', d: 0 },
        ]},
        { n: 'Fase 2: Primeiros R$ (30–60)', c: '#e8b86b', tasks: [
          { t: 'Ofertar serviços no Fiverr, Workana e Upwork', d: 0 },
          { t: 'Prospectar: Instagram, Google Maps, WhatsApp', d: 0 },
          { t: 'Fechar o primeiro cliente', d: 0 },
        ]},
        { n: 'Fase 3: Escala (60–90)', c: '#4f9e7a', tasks: [
          { t: 'Criar produto digital', d: 0 },
          { t: 'Criar serviço recorrente ou assinatura', d: 0 },
          { t: 'Automatizar a entrega', d: 0 },
          { t: 'Repetir o que vendeu', d: 0 },
        ]},
      ],
    },
  },
  tl: {
    t: 'Plano TI de 10 anos (2026–2036)', s: 'Fases, metas de renda e entregas.',
    years: [
      { a: '2026', y: 'Fundamentos + primeira renda: R$ 1–3 mil/mês → US$ 500–1k', now: 1, tasks: [
        { t: 'Meses 1–3: Web do zero + primeiros freelas', d: 0 },
        { t: 'Meses 4–6: templates, Chrome Extensions e SaaS simples', d: 0 },
        { t: 'Meses 7–12: mobile básico + Unity intro', d: 0 },
      ]},
      { a: '2027–2028', y: 'Produtos passivos + escala: US$ 2–4k/mês', tasks: [
        { t: 'Lançar 5+ assets 3D na Unity Store', d: 0 },
        { t: 'Primeiro jogo simples (Steam + Google Play)', d: 0 },
        { t: 'SaaS v1 com IA', d: 0 },
        { t: 'Cloud + certificações AWS', d: 0 },
      ]},
      { a: '2029–2031', y: 'Diversificação: US$ 5–8k/mês', tasks: [
        { t: 'IA + Data Science em todos os produtos', d: 0 },
        { t: 'Cybersecurity: pentest freelance', d: 0 },
        { t: 'Desktop apps + primeiros dApps blockchain', d: 0 },
        { t: 'Jogos Unreal + mobile avançado', d: 0 },
      ]},
      { a: '2032–2036', y: 'Império + prosperidade: US$ 10k+/mês + patrimônio', tasks: [
        { t: 'Criar agência ou empresa própria', d: 0 },
        { t: 'Portfólio com 50+ produtos', d: 0 },
        { t: 'IoT e cloud avançado', d: 0 },
        { t: 'Venda de apps e SaaS', d: 0 },
      ]},
    ],
  },
  ld: { t: 'CRM de leads', s: 'Clientes que você encontrou no Maps, Instagram ou WhatsApp. Clique na linha para avançar o status.', items: [] },
}

export const defaultWork = () => {
  const d = JSON.parse(JSON.stringify(DEF))
  Object.values(d.ck).forEach((s) => s.groups.forEach((g) => { g.tasks = g.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t)) }))
  d.tl.years.forEach((y) => { y.tasks = y.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t)) })
  Object.values(d.cs).forEach((sec) => sec.cards.forEach((c) => { for (const k in c) if (c[k] == null) delete c[k] }))
  return d
}
3. Front-end — styles/work.css
Cópia fiel do CSS do HTML do Work. Sem prefixo, isolado pelo <style id="work-css">. Adicionei .toast e .saving no padrão Hobbies e .meta (usado no card de renda):

css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
:root{--bg:#0b0d10;--card:#12171d;--hover:#181f27;--line:#232b34;--text:#e8edf2;--dim:#9bb8da;--faint:#6f7e8f;--accent:#7fa9d0;--gold:#e8b86b;--green:#4f9e7a;--rose:#d97b8f;--purple:#a78bda}
html{scroll-behavior:smooth;scroll-padding-top:72px}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;line-height:1.6;
background-image:radial-gradient(circle at 15% 5%,rgba(127,169,208,.09),transparent 40%),radial-gradient(circle at 85% 60%,rgba(232,184,107,.06),transparent 40%);background-attachment:fixed}

.wrap{max-width:1100px;margin:0 auto;padding:0 24px}

nav{position:sticky;top:0;z-index:10;background:rgba(11,13,16,.85);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;align-items:center;gap:6px;overflow-x:auto;height:56px;white-space:nowrap}
nav a{color:var(--dim);text-decoration:none;font-size:.85rem;font-weight:500;padding:6px 12px;border-radius:20px;transition:.2s}
nav a:hover{background:#1a2129;color:var(--text)}
nav .back{margin-right:auto;color:var(--gold);font-weight:600}

.hero{text-align:center;padding:80px 0 56px}
.badge{display:inline-flex;gap:8px;background:#1a2129;border:1px solid #2d3640;padding:6px 16px;border-radius:40px;font-size:.78rem;color:var(--dim);margin-bottom:22px}
.hero h1{font-size:clamp(2.6rem,8vw,5rem);font-weight:800;letter-spacing:-.04em;line-height:1;margin-bottom:18px;background:linear-gradient(135deg,#fff,#7fa9d0);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.hero p{color:var(--dim);font-size:1.1rem;max-width:620px;margin:0 auto 26px}

.chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.chip{background:rgba(127,169,208,.1);border:1px solid rgba(127,169,208,.25);color:var(--accent);padding:5px 14px;border-radius:30px;font-size:.82rem;font-weight:500}
.chip.g{background:rgba(232,184,107,.1);border-color:rgba(232,184,107,.3);color:var(--gold)}
.chip.p{background:rgba(167,139,218,.1);border-color:rgba(167,139,218,.3);color:var(--purple)}
.chips.l{justify-content:flex-start;margin-top:12px}

.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px;margin-bottom:72px}
.stat{position:relative;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px;text-align:center}
.stat b{display:block;font-size:2rem;font-weight:800;color:var(--gold);letter-spacing:-.02em}
.stat span{font-size:.8rem;color:var(--faint)}
.stat .ctl{margin:8px 0 0}

section{margin-bottom:64px}
h2{font-size:1.7rem;font-weight:800;letter-spacing:-.02em;margin-bottom:6px}
.sub{color:var(--faint);margin-bottom:26px;font-size:.95rem}

.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px}
.card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:26px;transition:.25s}
.card:hover{border-color:var(--accent);background:var(--hover);transform:translateY(-3px)}
.card .e{font-size:1.8rem;margin-bottom:12px}
.card h3{font-size:1.05rem;margin-bottom:8px}
.card h3 a{color:var(--accent);text-decoration:none}
.card h3 a:hover{text-decoration:underline}
.card p,.card li{color:var(--dim);font-size:.9rem}
.card ul{list-style:none;display:grid;gap:4px}
.card li::before{content:"›";color:var(--accent);margin-right:8px}

.bar{height:10px;background:#1a2129;border-radius:10px;overflow:hidden;margin-bottom:28px}
.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--green),var(--accent));transition:width .5s}

.tl{border-left:2px solid var(--line);margin-left:8px;display:grid;gap:22px}
.yr{position:relative;padding-left:28px}
.yr::before{content:"";position:absolute;left:-8px;top:8px;width:14px;height:14px;border-radius:50%;background:var(--bg);border:2px solid var(--accent)}
.yr.now::before{background:var(--gold);border-color:var(--gold);box-shadow:0 0 0 5px rgba(232,184,107,.2)}
.yr h3{font-size:1rem;margin-bottom:8px;display:flex;align-items:center;flex-wrap:wrap;gap:4px}
.yr h3 span{color:var(--faint);font-weight:500;margin-left:8px;font-size:.85rem}
.yr .now-tag{background:var(--gold);color:#0b0d10;font-size:.65rem;font-weight:700;padding:2px 8px;border-radius:10px;margin-left:8px}

.task{display:flex;gap:10px;align-items:flex-start;padding:7px 12px;border-radius:10px;cursor:pointer;font-size:.9rem;color:var(--dim);transition:.2s;user-select:none}
.task:hover{background:#1a2129}
.task .box{flex:none;width:18px;height:18px;margin-top:3px;border:2px solid #3a4652;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:.7rem;color:#0b0d10}
.task.done{color:var(--faint);text-decoration:line-through}
.task.done .box{background:var(--green);border-color:var(--green)}
.task .tx{flex:1}

.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.pri h3{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.dot{width:10px;height:10px;border-radius:50%}

footer{border-top:1px solid var(--line);padding:32px 0 48px;text-align:center;color:var(--faint);font-size:.85rem}
footer a{color:var(--accent);text-decoration:none}

/* edição */
.ctl{display:inline-flex;gap:4px;margin-left:auto;flex:none}
.card>.ctl{position:absolute;top:10px;right:10px}
.ctl button,.mini{background:#1a2129;border:1px solid #2d3640;color:var(--dim);border-radius:8px;padding:2px 8px;font-size:.75rem;cursor:pointer;font-family:inherit}
.ctl button:hover,.mini:hover{background:var(--accent);color:#0b0d10}
.ctl button:last-child:hover{background:var(--rose)}
.mini{margin-left:10px;vertical-align:middle}

.add{display:block;margin:14px 0 0;background:transparent;border:1px dashed #3a4652;color:var(--faint);border-radius:12px;padding:10px 16px;font-family:inherit;font-size:.85rem;cursor:pointer;transition:.2s}
.add:hover{border-color:var(--accent);color:var(--accent)}
.add.sm{padding:5px 12px;margin-top:8px;font-size:.78rem}

.tool{position:fixed;right:18px;bottom:18px;z-index:20;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.tool button{background:var(--card);border:1px solid #2d3640;color:var(--text);border-radius:30px;padding:10px 18px;font-family:inherit;font-weight:600;font-size:.85rem;cursor:pointer;box-shadow:0 8px 24px -8px #000}
.tool button:hover{border-color:var(--accent)}
.tool .on{background:var(--gold);color:#0b0d10;border-color:var(--gold)}

.ov{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:50;display:flex;align-items:center;justify-content:center;padding:20px}
.md{background:var(--card);border:1px solid #2d3640;border-radius:20px;padding:26px;width:100%;max-width:460px;max-height:90vh;overflow:auto}
.md h3{margin-bottom:16px}
.md label{display:block;font-size:.78rem;color:var(--faint);margin:12px 0 4px}
.md input,.md textarea,.md select{width:100%;background:var(--bg);border:1px solid var(--line);color:var(--text);border-radius:10px;padding:9px 12px;font-family:inherit;font-size:.9rem}
.md textarea{min-height:90px;resize:vertical}
.md .row{display:flex;gap:10px;justify-content:flex-end;margin-top:20px}
.md .row button{border-radius:10px;padding:9px 18px;border:1px solid #2d3640;background:#1a2129;color:var(--text);cursor:pointer;font-family:inherit;font-weight:600}
.md .row .ok{background:var(--accent);color:#0b0d10;border-color:var(--accent)}

/* renda + leads */
.meta{color:var(--dim);font-size:.88rem;margin:6px 0 10px}
.rw{cursor:default}
.rw .box{display:none}
.rw .am{margin-left:auto;font-weight:700;color:var(--gold);white-space:nowrap}
.rw .ctl{margin-left:10px}
.rw small{color:var(--faint);margin-left:8px}
.st{margin-left:auto;font-size:.72rem;font-weight:700;padding:2px 10px;border-radius:20px;color:#0b0d10;white-space:nowrap}
.lead{cursor:pointer}
.lead .ctl{margin-left:8px}

/* extras React */
.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:60;background:var(--card);border:1px solid #2d3640;color:

continue