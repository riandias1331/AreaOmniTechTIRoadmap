const DEF = {
  hero: {
    badge: '✝️ Católico · ⚡ Mentalidade Alpha · 🎯 1% todo dia',
    name: 'Rian Dias',
    tag: 'Desenvolvedor Full Stack em construção. Fé, disciplina e constância para construir patrimônio, corpo forte e uma vida com propósito.',
    chips: ['Eng. de Software', 'Dev Omnitech', 'Investidor', 'Atleta', 'Belo Horizonte · MG'],
  },
  stats: [
    { v: '21', l: 'anos de idade' },
    { v: 'R$ 10k+', l: 'já investidos' },
    { auto: 1, l: 'da linha do tempo concluída' },
    { v: '1%', l: 'melhor a cada dia' },
  ],
  quote: {
    t: '“Não preciso ser perfeito hoje. Preciso ser 1% melhor.”',
    s: 'Disciplina & constância durante anos',
  },
  cs: {
    sobre: {
      t: 'Sobre mim', s: 'Quem eu sou e no que eu acredito.',
      cards: [
        { e: '✝️', t: 'Identidade e fé', p: 'Cristão católico convicto. Vivo minha fé pela oração diária e alinho todas as áreas da vida aos meus princípios e valores.' },
        { e: '🛡️', t: 'Disciplina pessoal', p: 'Praticante de NoFap. Mentalidade 1% Alpha: melhoro um pouco todos os dias, sem negociar a constância.' },
        { e: '💻', t: 'Carreira e habilidades', p: 'Em evolução constante como dev Full Stack Omnitech.', c: ['Web', 'IA', 'Games', 'Data Science', 'Mobile', 'Desktop', 'Blockchain', 'Cloud', 'Cybersecurity'] },
        { e: '💪', t: 'Corpo, mente e espírito', l: ['Musculação, cardio e calistenia', 'Futebol, basquete, F1 e lutas', 'Arte marcial', 'Leitura e oração diárias'] },
        { e: '❤️', t: 'Paixões', c: ['Tecnologia', 'Esportes', 'Carros', 'Xadrez', 'Animais e natureza', 'Games'] },
        { e: '🧭', t: 'Valores e princípios', c: ['Disciplina', 'Integridade', 'Fé', 'Melhoria contínua', 'Limites claros', 'Foco no longo prazo', 'Responsabilidade', 'Resiliência'], cc: 'g' },
      ],
    },
    metas: {
      t: 'Objetivos e metas de vida', s: 'Liberdade financeira e conquistas que quero construir.',
      cards: [
        { e: '💰', t: 'Super carteira', p: 'Patrimônio sólido e diversificado:', l: ['Bitcoin e criptoativos', 'ETFs internacionais (S&P 500)', 'Renda fixa brasileira', 'Ações e FIIs'] },
        { e: '🏆', t: 'Conquistas materiais', l: ['Casa em Belo Horizonte', 'Sítio', 'Carro', 'Viagens nacionais e internacionais'] },
        { e: '🚀', t: 'Empresas', l: ['RegidSoft: co-working e sede própria', 'BlackScorpion', 'Carreira consolidada em TI'] },
        { e: '🌎', t: 'O que mais acelera', l: ['Inglês', 'TI, IA e vendas', 'Shape e saúde', 'Comunicação e networking', 'Investir cedo, sem dívidas ruins'] },
      ],
    },
    sonhos: {
      t: 'Sonhos e conquistas', s: 'A visão do que vem pela frente.',
      cards: [
        { e: '🏡', t: 'Imóveis', p: 'Casa em BH (Orla da Pampulha, Castelo, Ouro Preto, Prado ou bairros próximos ao centro), sítio da família e sede própria da RegidSoft.' },
        { e: '🏎️', t: 'Luxo', p: 'LaFerrari, Lamborghini Veneno.' },
        { e: '🏁', t: 'Esportivos', p: 'BMW i8, Porsche 911, Mercedes AMG, Audi.' },
        { e: '🚗', t: 'Intermediários', p: 'BMW 320i, Mecca, Audi A3, Porsche.' },
        { e: '🚙', t: 'SUV / Crossover', p: 'HR-V, Compass, Freemont.' },
        { e: '🚘', t: 'Sedans', p: 'Civic G10, Jetta.' },
      ],
    },
  },
  pri: {
    t: 'Prioridades atuais', s: 'Clique para marcar como concluído. Use ✏️ Editar para mudar tudo.',
    groups: [
      { n: 'Alta prioridade', c: '#d97b8f', tasks: [
        { t: 'Academia', d: 1 }, { t: 'Investimentos', d: 1 }, { t: 'RegidSoft', d: 0 },
        { t: 'NoFap', d: 0 }, { t: 'Inglês', d: 0 }, { t: 'Comunicação', d: 0 },
        { t: 'Networking', d: 0 }, { t: 'Casa / aluguel', d: 0 },
        { t: 'Vaga em T.I.', d: 0 }, { t: 'Carro', d: 0 },
      ]},
      { n: 'Média prioridade', c: '#e8b86b', tasks: [
        { t: 'CNH', d: 1 }, { t: 'Passaporte', d: 1 },
      ]},
      { n: 'Baixa prioridade', c: '#7fa9d0', tasks: [] },
    ],
  },
  tl: {
    t: 'Linha do tempo', s: 'Do passado concluído até os 30+.',
    years: [
      { a: '17', y: '', tasks: [{ t: 'Formar na escola', d: 1 }] },
      { a: '18', y: '', tasks: [{ t: 'Primeiro trabalho fichado', d: 1 }] },
      { a: '19', y: '', tasks: [{ t: 'Começar faculdade de Eng. de Software', d: 1 }] },
      { a: '20', y: '2025', tasks: [
        { t: 'Academia', d: 1 }, { t: 'Começar a investir', d: 1 },
        { t: 'Passaporte', d: 1 }, { t: 'Musculação em casa', d: 1 },
        { t: 'Jogo do Galo no Mineirão', d: 1 },
      ]},
      { a: '21', y: '2026', now: 1, tasks: [
        { t: 'CNH', d: 1 }, { t: '10 mil investidos', d: 1 },
        { t: 'Vaga na área de TI (estágio)', d: 0 },
        { t: 'Jogo do Galo no MRV', d: 0 },
      ]},
      { a: '22', y: '2027', tasks: [
        { t: 'NoFap o ano todo', d: 0 }, { t: 'Aprender inglês', d: 0 },
        { t: 'Formar na faculdade', d: 0 }, { t: 'Alimentação boa (base dieta roça)', d: 0 },
        { t: 'Aprender a cozinhar', d: 0 }, { t: 'Construir rotina', d: 0 },
        { t: 'Viajar pelo Brasil sozinho', d: 0 }, { t: 'Primeira viagem de avião', d: 0 },
        { t: 'Reparos de homem: pneu, elétrica', d: 0 },
      ]},
      { a: '23', y: '2028', tasks: [
        { t: 'Morar sozinho', d: 0 }, { t: 'Primeira viagem internacional (Chile, Argentina…)', d: 0 },
        { t: 'Primeiro carro', d: 0 }, { t: 'Entrar forte em TI', d: 0 },
      ]},
      { a: '24', y: '2029', tasks: [
        { t: 'Viagem internacional', d: 0 }, { t: 'Conseguir emprego melhor', d: 0 },
        { t: 'Criar reserva financeira', d: 0 }, { t: 'Começar empreendimento: RegidSoft', d: 0 },
      ]},
      { a: '25', y: '2030', tasks: [
        { t: 'Shape visível', d: 0 }, { t: 'Melhorar estilo e comunicação', d: 0 },
        { t: 'Networking', d: 0 },
      ]},
      { a: '26', y: '2031', tasks: [
        { t: 'Shape ok e funcional', d: 0 },
        { t: 'Rotina de esportes (futebol, luta, F1, basquete)', d: 0 },
      ]},
      { a: '27', y: '2032', tasks: [
        { t: 'Casar ou namoro sério', d: 0 }, { t: 'Ganhar R$ 10k+', d: 0 },
        { t: 'Comprar casa/apê financiado', d: 0 }, { t: 'Ter estabilidade', d: 0 },
        { t: 'Viajar com frequência', d: 0 }, { t: 'Melhor carro', d: 0 },
        { t: 'Investimentos maiores', d: 0 }, { t: 'Empresa própria ou cargo melhor', d: 0 },
      ]},
      { a: '28', y: '2033', tasks: [
        { t: 'Casa/apê', d: 0 }, { t: 'Casamento', d: 0 },
        { t: 'Filho', d: 0 }, { t: 'Patrimônio', d: 0 },
        { t: 'Empresa/carreira consolidada', d: 0 },
      ]},
      { a: '30–40', y: '2036', tasks: [
        { t: 'Patrimônio', d: 0 }, { t: 'Casa própria', d: 0 },
        { t: 'Família estruturada', d: 0 }, { t: 'Negócio próprio', d: 0 },
        { t: 'Ganhar R$ 20k–100k+', d: 0 },
        { t: 'Viajar internacionalmente com frequência', d: 0 },
        { t: 'Investimentos fortes', d: 0 },
      ]},
    ],
  },
}

export const defaultRian = () => JSON.parse(JSON.stringify(DEF))