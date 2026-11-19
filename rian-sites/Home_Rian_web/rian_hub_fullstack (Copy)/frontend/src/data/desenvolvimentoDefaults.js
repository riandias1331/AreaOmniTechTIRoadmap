// Desenvolvimento Pessoal — estrutura idêntica ao DEF do HTML.
// Salvo no Mongo como { key: 'default', data: { hero, stats, cs, ck, tl, ordem, wish } }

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
    badge: '🗿 Alpha Mode · Desenvolvimento Pessoal',
    name: 'Alpha',
    tag: 'Disciplina, corpo, mente, dinheiro, carreira e estilo. Um plano de evolução real — do fundamento à liberdade.',
    chips: ['Valores', 'Princípios', 'Físico', 'Mente', 'Carreira', 'Dinheiro', 'Relacionamentos', 'Estilo', 'Casa'],
  },
  stats: [
    { auto: 1, l: 'do plano concluído' },
    { v: '1%', l: 'todo dia' },
    { v: '5 anos', l: 'visão Alpha' },
    { v: '9', l: 'pilares de evolução' },
  ],
  cs: {
    pilares: {
      t: 'Pilares Alpha',
      s: 'A base de tudo. Valores, princípios e áreas que sustentam o homem completo.',
      cards: [
        L('🏛️', 'Valores', 'Honestidade, disciplina, responsabilidade, respeito. O que você é quando ninguém está vendo.', ['Honestidade radical', 'Disciplina acima da motivação', 'Responsabilidade total', 'Respeito a si e aos outros']),
        L('📜', 'Princípios', 'As regras que guiam suas decisões.', ['1% todo dia', 'Constância > perfeição', 'Silêncio estratégico', 'Fazer o difícil primeiro', 'Nunca agir por carência']),
        L('💪', 'Físico', 'Corpo forte, saúde e presença.', ['Academia 4–5x/semana', 'Shape visível', 'Sono e alimentação organizados', 'Correr 5km', 'Nadar', 'Lutar (boxe, jiujitsu)']),
        L('🧠', 'Mente', 'Controle emocional e clareza.', ['Cortar vícios (redes em excesso, pornografia, desorganização)', 'Rotina fixa', '1 livro ou curso por mês', 'Meditação ou silêncio diário', 'Redes sociais sob controle']),
        L('💻', 'Carreira TI', 'Entrar, crescer e dominar.', ['Estágio ou júnior em TI', 'Inglês básico → avançado', 'Portfólio GitHub + 1 projeto real', 'Senioridade ou negócio próprio', 'Trabalho remoto ou híbrido']),
        L('💰', 'Dinheiro', 'Reserva, investimento e liberdade.', ['Reserva R$15–20k (1 ano) → R$50–70k (3 anos) → R$100k+ (5 anos)', 'Investir todo mês', 'Sem dívidas burras', 'Cartão e crédito sob controle', 'Renda paralela (freela, produto, SaaS)']),
        L('❤️', 'Relacionamentos', 'Escolher com critério, não por carência.', ['Não namorar por carência', 'Saber escolher mulher', 'Relacionamento leve ou solteiro focado', 'Networking masculino forte', 'Possibilidade real de casar (se quiser)']),
        L('👔', 'Estilo', 'Presença e identidade visual.', ['Tênis branco', 'Camisas básicas sem estampa', 'Calça sarja', 'Alfaiataria', 'Relógios: Casio F91W, A158, G-Shock, smartwatch', 'Tênis de corrida e academia', 'Chuteiras (futsal, society, campo)']),
        L('🏠', 'Homem da Casa', 'Independência prática e sobrevivência.', ['Furadeira e parafusadeira', 'Kit chaves (fenda, Phillips, Allen, boca)', 'Multímetro', 'Trocar pneu, calibrar, chupeta', 'Desentupir pia, trocar torneira', 'Fazer fogo, nós, abrigo', 'Kit emergência (go-bag)']),
      ],
    },
    regras: {
      t: 'Regras de vida',
      s: 'O que você não negocia.',
      cards: [
        L('⛔', 'Nunca', 'Coisas que você não faz.', ['Gastar pra parecer rico', 'Agir por carência', 'Ficar em relacionamento que te diminui', 'Prometer e não cumprir', 'Deixar a rotina te dominar']),
        L('✅', 'Sempre', 'Coisas que você faz.', ['Treinar mesmo sem vontade', 'Estudar todo dia', 'Investir todo mês', 'Falar a verdade', 'Cuidar do corpo e da mente', 'Fazer o difícil primeiro']),
        L('🎯', 'Foco', 'O que importa agora.', ['Fase 1 — Fundamento: academia, rotina, inglês, CNH, portfólio, reserva', 'Fase 2 — Expansão: emprego TI, renda, comunicação, networking, renda paralela', 'Fase 3 — Liberdade: morar sozinho, viagem internacional, negócio escalável']),
      ],
    },
  },
  ck: {
    hoje: {
      t: 'Fazer hoje',
      s: 'O básico que constrói o Alpha.',
      groups: [
        { n: 'Corpo', c: '#7fa9d0', tasks: [{ t: 'Academia ou treino em casa', d: 0 }, { t: '8 copos de água', d: 0 }, { t: 'Dormir 7–8h', d: 0 }] },
        { n: 'Mente', c: '#4f9e7a', tasks: [{ t: 'Ler 10 páginas', d: 0 }, { t: 'Escrever 1 linha de gratidão', d: 0 }, { t: 'Sem redes por 1h', d: 0 }] },
        { n: 'Carreira', c: '#e8b86b', tasks: [{ t: '1 commit no GitHub', d: 0 }, { t: '30min de inglês', d: 0 }, { t: 'Estudar 1h da área TI', d: 0 }] },
        { n: 'Dinheiro', c: '#a78bda', tasks: [{ t: 'Anotar gastos do dia', d: 0 }, { t: 'Revisar orçamento', d: 0 }] },
        { n: 'Casa', c: '#d97b8f', tasks: [{ t: 'Arrumar a cama', d: 0 }, { t: '1 tarefa de manutenção', d: 0 }] },
      ],
    },
    mensal: {
      t: 'Checklist mensal — 2026 Alpha',
      s: 'O que precisa ser feito todo mês.',
      groups: [
        { n: 'Corpo', c: '#7fa9d0', tasks: [{ t: '16+ treinos no mês', d: 0 }, { t: 'Peso e medidas anotados', d: 0 }, { t: '0 desculpas', d: 0 }] },
        { n: 'Mente', c: '#4f9e7a', tasks: [{ t: '1 livro ou 1 curso', d: 0 }, { t: 'Rotina escrita e seguida', d: 0 }, { t: 'Redes sociais sob controle', d: 0 }] },
        { n: 'Carreira', c: '#e8b86b', tasks: [{ t: '1 projeto técnico por mês', d: 0 }, { t: 'GitHub atualizado', d: 0 }, { t: 'LinkedIn ativo', d: 0 }, { t: 'Aplicar para vagas (se necessário)', d: 0 }] },
        { n: 'Inglês', c: '#a78bda', tasks: [{ t: '20–30h/mês', d: 0 }, { t: 'Conversação semanal', d: 0 }, { t: 'Vídeo sem legenda', d: 0 }] },
        { n: 'Dinheiro', c: '#4f9e7a', tasks: [{ t: 'Investiu no mês', d: 0 }, { t: 'Gastos registrados', d: 0 }, { t: 'Reserva crescendo', d: 0 }] },
        { n: 'Social', c: '#e8b86b', tasks: [{ t: '1 evento/network por mês', d: 0 }, { t: 'Contato com alguém melhor que você', d: 0 }] },
        { n: 'Relacionamentos', c: '#d97b8f', tasks: [{ t: 'Não agir por carência', d: 0 }, { t: 'Manter foco no plano', d: 0 }] },
      ],
    },
  },
  tl: {
    t: 'Plano Alpha',
    s: '1 ano de base, 3 anos de independência, 5 anos de liberdade.',
    years: [
      {
        a: '1 ano (20 → 21)', y: 'Base forte, identidade e renda inicial', now: 1,
        tasks: [
          { t: 'Academia 4–5x/semana', d: 0 }, { t: 'Shape visível', d: 0 }, { t: 'Sono e alimentação organizados', d: 0 },
          { t: 'Controle emocional', d: 0 }, { t: 'Cortar vícios', d: 0 }, { t: 'Rotina fixa', d: 0 },
          { t: 'Entrar em TI (estágio ou júnior)', d: 0 }, { t: 'Inglês básico', d: 0 }, { t: 'Portfólio GitHub + 1 projeto real', d: 0 },
          { t: 'Reserva R$15–20k', d: 0 }, { t: 'Investir todo mês', d: 0 }, { t: 'CNH em andamento', d: 0 },
          { t: 'Morar com família (economizar)', d: 0 }, { t: 'Não namorar por carência', d: 0 },
        ],
      },
      {
        a: '3 anos (21 → 23)', y: 'Independência e respeito',
        tasks: [
          { t: 'Shape sólido', d: 0 }, { t: 'Força + estética', d: 0 }, { t: 'Trabalhando firme em TI', d: 0 },
          { t: 'Renda subindo todo ano', d: 0 }, { t: 'Inglês intermediário → avançado', d: 0 }, { t: '1 renda paralela (freela, produto, SaaS)', d: 0 },
          { t: 'Patrimônio R$50–70k', d: 0 }, { t: 'Cartão e crédito sob controle', d: 0 }, { t: 'Nenhuma dívida burra', d: 0 },
          { t: 'Morar sozinho ou dividir bem', d: 0 }, { t: 'Viagem internacional', d: 0 }, { t: 'Networking masculino forte', d: 0 },
          { t: 'Saber escolher mulher', d: 0 }, { t: 'Relacionamento leve ou solteiro focado', d: 0 },
        ],
      },
      {
        a: '5 anos (21 → 25)', y: 'Liberdade de escolha',
        tasks: [
          { t: 'Corpo acima da média', d: 0 }, { t: 'Saúde e disciplina natural', d: 0 }, { t: 'Senioridade em TI ou negócio próprio', d: 0 },
          { t: 'Inglês fluente', d: 0 }, { t: 'Trabalho remoto ou híbrido', d: 0 }, { t: 'Autoridade técnica', d: 0 },
          { t: 'Patrimônio ≥ R$100k', d: 0 }, { t: 'Investimentos diversificados', d: 0 }, { t: 'Não depender de um único salário', d: 0 },
          { t: 'Casa organizada', d: 0 }, { t: 'Viagens internacionais regulares', d: 0 }, { t: 'Possibilidade real de casar (se quiser)', d: 0 },
        ],
      },
    ],
  },
  ordem: {
    t: 'Ordem exata do que focar (sem confusão)',
    s: 'Sequência para não se perder.',
    groups: [
      { n: 'Fase 1 — Fundamento (agora)', c: '#7fa9d0', tasks: [{ t: 'Academia', d: 0 }, { t: 'Rotina fixa (sono, treino, estudo)', d: 0 }, { t: 'Inglês básico', d: 0 }, { t: 'CNH', d: 0 }, { t: 'Portfólio TI', d: 0 }, { t: 'Reserva financeira', d: 0 }] },
      { n: 'Fase 2 — Expansão', c: '#e8b86b', tasks: [{ t: 'Emprego TI', d: 0 }, { t: 'Renda crescente', d: 0 }, { t: 'Comunicação e postura', d: 0 }, { t: 'Networking', d: 0 }, { t: 'Renda paralela', d: 0 }] },
      { n: 'Fase 3 — Liberdade', c: '#4f9e7a', tasks: [{ t: 'Morar sozinho', d: 0 }, { t: 'Viagem internacional', d: 0 }, { t: 'Negócio escalável', d: 0 }, { t: 'Escolher relacionamento (se quiser)', d: 0 }] },
    ],
  },
  wish: {
    t: 'Wishlist Alpha',
    s: 'Itens, ferramentas e equipamentos para conquistar.',
    items: [],
  },
}

export const defaultDesenvolvimento = () => {
  const d = JSON.parse(JSON.stringify(DEF))
  // normaliza tasks que podem vir como array ou objeto
  Object.values(d.ck).forEach((s) => s.groups.forEach((g) => { g.tasks = g.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t)) }))
  d.tl.years.forEach((y) => { y.tasks = y.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t)) })
  if (d.ordem) d.ordem.groups.forEach((g) => { g.tasks = g.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t)) })
  Object.values(d.cs).forEach((sec) => sec.cards.forEach((c) => { for (const k in c) if (c[k] == null) delete c[k] }))
  return d
}