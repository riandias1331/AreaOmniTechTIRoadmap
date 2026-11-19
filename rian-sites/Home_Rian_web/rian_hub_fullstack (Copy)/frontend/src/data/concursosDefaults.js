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
    badge: '📝 Concursos · BH · TI · PF · PRF · SERPRO',
    name: 'Concursos',
    tag: 'Estratégia híbrida: TI como plano principal, concurso como plano B inteligente. Foco em SERPRO, PF e PRF — sem largar a carreira técnica.',
    chips: ['Belo Horizonte', 'SERPRO', 'Polícia Federal', 'PRF', 'TI / Backend', 'Plano B'],
  },
  stats: [
    { auto: 1, l: 'do roadmap concluído' },
    { v: 'SERPRO', l: 'melhor encaixe TI' },
    { v: 'PF', l: 'maior salário' },
    { v: 'PRF', l: 'mais viável no curto prazo' },
  ],
  quote: {
    t: '“Não troque uma vantagem construída por medo de mudança.”',
    s: 'TI primeiro. Concurso como plano B inteligente.',
  },
  cs: {
    bh: {
      t: 'Concursos em Belo Horizonte',
      s: 'O que dá para fazer morando em BH — provas costumam acontecer na própria cidade.',
      cards: [
        L('🏙️', 'BH não limita nada', null, [
          'Provas de PF, PRF e SERPRO normalmente acontecem em BH',
          'Trabalho pode ser em outro estado após a posse',
          'Unidades da PF em BH (imigração e passaportes)',
          'Superintendência Regional da PRF em Minas Gerais',
          'SERPRO possui unidades e equipes em BH',
        ]),
        L('🕵️', 'PF em BH', null, [
          'Unidades da Polícia Federal na cidade',
          'Posto de passaportes no Shopping Ponteio (atendimento ao público)',
          'Agentes, escrivães e servidores administrativos no atendimento',
          'Delegados e peritos atuam em investigações e perícia',
        ]),
        L('🚔', 'PRF em BH', null, [
          'Superintendência Regional em Minas Gerais',
          'Postos operacionais espalhados pelo estado',
          'Patrulhamento de rodovias federais',
        ]),
        L('💻', 'SERPRO em BH', null, [
          'Unidades e equipes do SERPRO na cidade',
          'Vagas em concursos nacionais podem lotar em BH',
          'Possibilidade de home office',
        ]),
      ],
    },
    ti: {
      t: 'Foco TI — SERPRO e carreiras tech',
      s: 'O que combina com sua formação e prática.',
      cards: [
        L(
          '💻',
          'SERPRO — Analista de Sistemas',
          'Desenvolvimento backend, cloud, banco de dados, APIs e arquitetura.',
          [
            'Salário ~R$ 7k a R$ 9k + benefícios',
            'Crescimento estável',
            'Concurso válido até 2027 (verificar edital)',
            'Melhor encaixe para quem é Java/Spring/Node/Cloud',
          ],
        ),
        L('☁️', 'SERPRO — Infraestrutura', null, ['Redes', 'Cloud', 'Data Centers', 'Segurança']),
        L('🔐', 'SERPRO — Segurança da Informação', null, [
          'Cybersecurity',
          'SOC',
          'Monitoramento',
          'Resposta a incidentes',
        ]),
        L(
          '🧪',
          'PF — Perito Criminal Federal (TI)',
          'Informática forense, segurança da informação, computação, engenharia de software e redes.',
          [
            'Salário inicial ~R$ 27,8 mil',
            'Carreira de elite técnica',
            'Exige formação específica na especialidade',
          ],
        ),
        L('🕵️', 'PF — Agente / Escrivão', 'Qualquer curso superior. Salário inicial ~R$ 14,7 mil.'),
        L('🚔', 'PRF — Policial Rodoviário', 'Qualquer curso superior + CNH B. Salário inicial ~R$ 12k a R$ 13k.'),
      ],
    },
    policia: {
      t: 'PF & PRF — comparativo direto',
      s: 'Dificuldade, salário e perfil.',
      cards: [
        L('🕵️', 'Polícia Federal', null, [
          'Prova mais ampla e profunda',
          'Contabilidade, Estatística e Direito detalhado',
          'Perfil investigativo',
          'Salário inicial ~R$ 14,7 mil (agente/escrivão/papiloscopista)',
          'Delegado e Perito: ~R$ 27,8 mil inicial',
        ]),
        L('🚔', 'Polícia Rodoviária Federal', null, [
          'Conteúdo mais enxuto',
          'Foco operacional: trânsito, leis, fiscalização',
          'Física básica cai um pouco',
          'Salário inicial ~R$ 12,3 mil',
          'Topo ~R$ 23 mil',
        ]),
        L('⚖️', 'Qual escolher?', null, [
          'Quer passar mais rápido → PRF',
          'Quer algo mais técnico/prestígio → PF',
          'Quer equilíbrio → começa PRF, depois tenta PF',
          'Para TI: Perito PF e SERPRO são os mais fortes',
        ]),
        L(
          '⚠️',
          'Dica que muda o jogo',
          'Se ainda trabalha/estuda e não tem base forte, PRF é muito mais viável no curto prazo.',
        ),
      ],
    },
    salarios: {
      t: 'Concursos com maior salário',
      s: 'Comparativo direto (valores de referência 2026 — sempre confira o edital vigente).',
      cards: [
        L('🥇', 'Delegado / Perito PF', '~R$ 27,8 mil inicial · topo ~R$ 41 mil+', [
          'Nível mais alto da PF',
          'Exige Direito + experiência (Delegado) ou formação específica (Perito)',
        ]),
        L('🥈', 'Agente / Escrivão / Papiloscopista PF', '~R$ 14,7 mil inicial · topo ~R$ 25,2 mil', [
          'Qualquer curso superior',
          'Carreira investigativa',
        ]),
        L('🥉', 'PRF', '~R$ 12,3 mil inicial · topo ~R$ 23 mil', [
          'Qualquer superior + CNH B',
          'Carreira operacional',
        ]),
        L('💻', 'SERPRO', '~R$ 7k a R$ 9k + benefícios', [
          'TI + estabilidade',
          'Possível home office',
          'Crescimento estável',
        ]),
      ],
    },
  },
  ck: {
    roadmap: {
      t: 'Superroadmap 1 Ano — PF + PRF + SERPRO',
      s: 'Núcleo comum → trilhas específicas → revisão e simulados. Para quem estuda part-time.',
      groups: [
        {
          n: 'Mês 1–3 — Fundação',
          c: '#7fa9d0',
          tasks: [
            { t: 'Português (interpretação, gramática, concordância)', d: 0 },
            { t: 'Raciocínio Lógico (proposições, tabela verdade)', d: 0 },
            { t: 'Informática (Windows, Linux, Office, redes básicas)', d: 0 },
            { t: 'Constitucional (direitos fundamentais, art. 37)', d: 0 },
            { t: 'Questões: 10–15/dia por matéria', d: 0 },
            { t: 'TAF: base aeróbica e adaptação de força', d: 0 },
          ],
        },
        {
          n: 'Mês 4–6 — Núcleo Jurídico',
          c: '#e8b86b',
          tasks: [
            { t: 'Administrativo (princípios, atos, licitações)', d: 0 },
            { t: 'Penal (teoria do crime, excludentes, penas)', d: 0 },
            { t: 'Processo Penal (inquérito, prisão, provas)', d: 0 },
            { t: 'Legislação Especial (drogas, organização criminosa, lavagem)', d: 0 },
            { t: 'Estatística (média, desvio padrão, probabilidade)', d: 0 },
            { t: 'Questões: 20–30/dia + revisão semanal', d: 0 },
          ],
        },
        {
          n: 'Mês 7–9 — Trilhas Específicas',
          c: '#a78bda',
          tasks: [
            { t: 'PF: Contabilidade + Direitos Humanos + Criminologia', d: 0 },
            { t: 'PRF: CTB + Resoluções CONTRAN + Física', d: 0 },
            { t: 'SERPRO: revisão do edital de TI + questões da banca', d: 0 },
            { t: 'Questões: 30–40/dia + mini-simulado semanal', d: 0 },
            { t: 'TAF: treino específico nos moldes do edital', d: 0 },
          ],
        },
        {
          n: 'Mês 10–12 — Integração e Reta Final',
          c: '#4f9e7a',
          tasks: [
            { t: 'Revisão cruzada do núcleo comum', d: 0 },
            { t: 'Simulados completos semanais (cronometrados)', d: 0 },
            { t: 'Leitura verticalizada do edital', d: 0 },
            { t: 'TAF: pico (mês 10) e taper (mês 12)', d: 0 },
            { t: 'Descanso estratégico antes da prova', d: 0 },
            { t: 'Revisão de erros históricos', d: 0 },
          ],
        },
      ],
    },
    taf: {
      t: 'TAF — Prioridade 10/10',
      s: 'Começa no Mês 1. Os índices exatos variam por edital, sexo e idade — sempre extraia do edital vigente.',
      groups: [
        {
          n: 'Mês 1–2 — Base',
          c: '#7fa9d0',
          tasks: [
            { t: 'Corrida contínua leve, 3x/semana', d: 0 },
            { t: 'Flexões, barra (ou assistida), abdominais', d: 0 },
            { t: 'Mobilidade e alongamento', d: 0 },
          ],
        },
        {
          n: 'Mês 3–5 — Desenvolvimento',
          c: '#e8b86b',
          tasks: [
            { t: 'Corrida com progressão de distância/tempo', d: 0 },
            { t: 'Aumento progressivo de séries e repetições', d: 0 },
            { t: 'Teste de Cooper periódico', d: 0 },
            { t: 'Natação (se exigida): 1–2x/semana', d: 0 },
          ],
        },
        {
          n: 'Mês 6–9 — Intensificação',
          c: '#a78bda',
          tasks: [
            { t: 'Treino específico nos moldes do teste oficial', d: 0 },
            { t: 'Simulação do TAF completo 1x/mês', d: 0 },
            { t: 'Ajuste fino conforme índice mínimo do edital', d: 0 },
          ],
        },
        {
          n: 'Mês 10–12 — Pico e Taper',
          c: '#4f9e7a',
          tasks: [
            { t: 'Mês 10: alta intensidade, simulações semanais', d: 0 },
            { t: 'Mês 11–12: reduzir volume, manter intensidade', d: 0 },
            { t: 'Última semana: treino leve, sem overtraining', d: 0 },
          ],
        },
      ],
    },
    checklist: {
      t: 'Checklist do Superroadmap',
      s: 'Núcleo comum, trilha TI e processo completo.',
      groups: [
        {
          n: 'Núcleo Comum (PF + PRF + SERPRO)',
          c: '#7fa9d0',
          tasks: [
            { t: 'Português', d: 0 },
            { t: 'Raciocínio Lógico-Matemático', d: 0 },
            { t: 'Informática / TI', d: 0 },
            { t: 'Direito Constitucional', d: 0 },
            { t: 'Direito Administrativo', d: 0 },
            { t: 'Ética no Serviço Público', d: 0 },
          ],
        },
        {
          n: 'Núcleo Policial (PF + PRF)',
          c: '#d97b8f',
          tasks: [
            { t: 'Direito Penal', d: 0 },
            { t: 'Processo Penal', d: 0 },
            { t: 'Legislação Especial', d: 0 },
            { t: 'Direitos Humanos', d: 0 },
            { t: 'Contabilidade (PF)', d: 0 },
            { t: 'CTB (PRF)', d: 0 },
          ],
        },
        {
          n: 'Trilha TI / SERPRO (contínua)',
          c: '#4f9e7a',
          tasks: [
            { t: 'Java: sintaxe, OOP, coleções, streams', d: 0 },
            { t: 'SQL / PostgreSQL / modelagem', d: 0 },
            { t: 'APIs REST + HTTP', d: 0 },
            { t: 'Spring / Spring Boot + JPA', d: 0 },
            { t: 'Testes (JUnit)', d: 0 },
            { t: 'Redes (OSI/TCP-IP)', d: 0 },
            { t: 'Arquitetura e Design Patterns', d: 0 },
            { t: 'Segurança aplicada a backend', d: 0 },
            { t: 'Docker + noções de cloud', d: 0 },
          ],
        },
        {
          n: 'Processo Completo',
          c: '#e8b86b',
          tasks: [
            {
              t: 'PF: Edital → Objetiva → Discursiva → Médicos → TAF → Psicológico → Investigação social → Curso de formação → Nomeação',
              d: 0,
            },
            {
              t: 'PRF: Edital → Objetiva → Discursiva → TAF → Médicos → Psicológico → Curso → Nomeação',
              d: 0,
            },
            { t: 'SERPRO: Edital → Objetiva → Convocação → Exames admissionais → Posse', d: 0 },
          ],
        },
        {
          n: 'Rotina de Questões',
          c: '#a78bda',
          tasks: [
            { t: 'Mês 1–3: 10–15/dia, sem cronômetro', d: 0 },
            { t: 'Mês 4–6: 20–30/dia + revisão semanal', d: 0 },
            { t: 'Mês 7–9: 30–40/dia + mini-simulado', d: 0 },
            { t: 'Mês 10: simulados completos quinzenais', d: 0 },
            { t: 'Mês 11: simulados semanais', d: 0 },
            { t: 'Mês 12: 1–2 simulados + revisão de erros', d: 0 },
          ],
        },
      ],
    },
  },
}

export const defaultConcursos = () => {
  const d = JSON.parse(JSON.stringify(DEF))
  Object.values(d.ck).forEach((s) =>
    s.groups.forEach((g) => {
      g.tasks = g.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t))
    }),
  )
  Object.values(d.cs).forEach((sec) =>
    sec.cards.forEach((c) => {
      for (const k in c) if (c[k] == null) delete c[k]
    }),
  )
  return d
}
