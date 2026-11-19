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