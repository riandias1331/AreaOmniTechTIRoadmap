// Escola — estrutura idêntica ao DEF do HTML.
// Salvo no Mongo como { key: 'default', data: { hero, stats, nodes, phases } }

const DEF = {
  hero: {
    badge: '🎓 Escola · Roadmaps de Estudo',
    name: 'Escola',
    tag: 'Roadmaps de Matemática, Inglês, Português, Ciências, História, Geografia, Física, Biologia e Química — com níveis básico, intermediário e avançado.',
    chips: ['Matemática', 'Inglês', 'Português', 'Ciências', 'História', 'Geografia', 'Física', 'Biologia', 'Química'],
  },
  stats: [
    { auto: 1, l: 'checklist concluído' },
    { v: '9', l: 'disciplinas' },
    { v: '3', l: 'níveis cada' },
    { v: '2026', l: 'meta' },
  ],
  nodes: [
    { id: 'MAT', status: 'basico', icon: '∑', title: 'Matemática', desc: 'Aritmética, álgebra, funções, geometria e cálculo.', tags: ['Álgebra', 'Geometria', 'Cálculo'] },
    { id: 'ING', status: 'basico', icon: '🌐', title: 'Inglês', desc: 'Vocabulário, gramática, leitura, escuta e conversação.', tags: ['Grammar', 'Listening', 'Speaking'] },
    { id: 'POR', status: 'basico', icon: '📖', title: 'Português', desc: 'Gramática, literatura, interpretação e redação.', tags: ['Gramática', 'Literatura', 'Redação'] },
    { id: 'CIE', status: 'basico', icon: '🔬', title: 'Ciências', desc: 'Introdução às ciências naturais e método científico.', tags: ['Método', 'Natureza', 'Experimentos'] },
    { id: 'HIS', status: 'basico', icon: '🏛️', title: 'História', desc: 'Antiguidade, Idade Média, Moderna, Contemporânea e Brasil.', tags: ['Antiga', 'Brasil', 'Mundo'] },
    { id: 'GEO', status: 'basico', icon: '🌍', title: 'Geografia', desc: 'Cartografia, clima, população, economia e geopolítica.', tags: ['Mapas', 'Clima', 'Geopolítica'] },
    { id: 'FIS', status: 'basico', icon: '⚛️', title: 'Física', desc: 'Mecânica, termologia, óptica, eletricidade e ondas.', tags: ['Mecânica', 'Energia', 'Ondas'] },
    { id: 'BIO', status: 'basico', icon: '🧬', title: 'Biologia', desc: 'Citologia, genética, ecologia, evolução e fisiologia.', tags: ['Célula', 'Genética', 'Ecologia'] },
    { id: 'QUI', status: 'basico', icon: '⚗️', title: 'Química', desc: 'Átomo, tabela periódica, ligações, reações e orgânica.', tags: ['Átomo', 'Reações', 'Orgânica'] },
  ],
  phases: [
    { num: 'Matemática', time: 'Básico → Avançado', title: 'Matemática', icon: '∑', subs: [
      { name: 'Básico', tasks: ['Operações com números inteiros, frações e decimais', 'Porcentagem, regra de três e proporção', 'Potenciação e radiciação', 'Expressões algébricas e equações do 1º grau', 'Geometria plana: perímetro e área', 'Interpretação de gráficos e tabelas'] },
      { name: 'Intermediário', tasks: ['Equações e inequações do 2º grau', 'Funções: afim, quadrática, exponencial e logarítmica', 'Progressões aritmética e geométrica', 'Trigonometria no triângulo retângulo', 'Geometria espacial: volume e área total', 'Análise combinatória e probabilidade básica'] },
      { name: 'Avançado', tasks: ['Trigonometria no ciclo trigonométrico', 'Geometria analítica: reta, circunferência e cônicas', 'Números complexos', 'Polinômios e equações polinomiais', 'Limites e derivadas (introdução ao cálculo)', 'Matrizes, determinantes e sistemas lineares'] },
    ]},
    { num: 'Inglês', time: 'Básico → Avançado', title: 'Inglês', icon: '🌐', subs: [
      { name: 'Básico', tasks: ['Alfabeto, pronúncia e números', 'Verbo to be e pronomes pessoais', 'Present simple e present continuous', 'Vocabulário do dia a dia (família, comida, cores)', 'Artigos, plural e preposições básicas', 'Frases afirmativas, negativas e interrogativas'] },
      { name: 'Intermediário', tasks: ['Past simple e past continuous', 'Present perfect e comparativos/superlativos', 'Futuro: will e going to', 'Modais: can, could, should, must', 'Leitura de textos curtos e listening de diálogos', 'Phrasal verbs e expressões comuns'] },
      { name: 'Avançado', tasks: ['Conditionals (0 a 3) e reported speech', 'Passive voice e relative clauses', 'Writing: e-mail, essay e relatório', 'Conversação fluente e debates', 'Listening de podcasts e filmes sem legenda', 'Vocabulário técnico e acadêmico (TOEFL/IELTS)'] },
    ]},
    { num: 'Português', time: 'Básico → Avançado', title: 'Português', icon: '📖', subs: [
      { name: 'Básico', tasks: ['Classes de palavras: substantivo, adjetivo, verbo', 'Ortografia e acentuação', 'Sujeito, predicado e tipos de frase', 'Leitura e interpretação de textos simples', 'Pontuação básica'] },
      { name: 'Intermediário', tasks: ['Análise sintática: período simples e composto', 'Concordância verbal e nominal', 'Regência e crase', 'Figuras de linguagem', 'Interpretação de textos argumentativos', 'Redação: estrutura dissertativa'] },
      { name: 'Avançado', tasks: ['Períodos compostos por subordinação', 'Literatura: movimentos e autores (Barroco ao Modernismo)', 'Redação nota 1000 (ENEM)', 'Análise literária e intertextualidade', 'Norma culta aplicada à escrita formal', 'Leitura crítica de textos filosóficos e jornalísticos'] },
    ]},
    { num: 'Ciências', time: 'Básico → Avançado', title: 'Ciências', icon: '🔬', subs: [
      { name: 'Básico', tasks: ['Método científico e observação', 'Estados físicos da matéria', 'Seres vivos e ecossistemas', 'Sistema solar e Terra', 'Corpo humano: sistemas básicos'] },
      { name: 'Intermediário', tasks: ['Célula e níveis de organização', 'Energia, calor e temperatura', 'Ciclos biogeoquímicos', 'Genética básica e hereditariedade', 'Fenômenos elétricos e magnéticos'] },
      { name: 'Avançado', tasks: ['Introdução à química e física aplicadas', 'Biotecnologia e DNA', 'Mudanças climáticas e sustentabilidade', 'Pesquisa científica e experimentos', 'Preparação para o ensino médio (Física, Química, Biologia)'] },
    ]},
    { num: 'História', time: 'Básico → Avançado', title: 'História', icon: '🏛️', subs: [
      { name: 'Básico', tasks: ['Pré-história e primeiras civilizações', 'Egito, Mesopotâmia, Grécia e Roma', 'Idade Média: feudalismo e Igreja', 'Grandes navegações', 'Brasil colonial'] },
      { name: 'Intermediário', tasks: ['Renascimento, Reforma e Iluminismo', 'Revolução Francesa e Industrial', 'Independências na América', 'Brasil Império e República Velha', 'Guerras Mundiais'] },
      { name: 'Avançado', tasks: ['Guerra Fria e mundo bipolar', 'Ditadura militar no Brasil', 'Globalização e conflitos atuais', 'Movimentos sociais e direitos humanos', 'Análise de fontes históricas e historiografia'] },
    ]},
    { num: 'Geografia', time: 'Básico → Avançado', title: 'Geografia', icon: '🌍', subs: [
      { name: 'Básico', tasks: ['Cartografia: mapas, escala e coordenadas', 'Relevo, clima e vegetação', 'Hidrografia e biomas brasileiros', 'População e migrações', 'Regiões do Brasil'] },
      { name: 'Intermediário', tasks: ['Geografia agrária e urbana', 'Industrialização e economia', 'Geopolítica e blocos econômicos', 'Questões ambientais', 'Globalização e redes'] },
      { name: 'Avançado', tasks: ['Geopolítica mundial contemporânea', 'Conflitos territoriais e recursos naturais', 'Sustentabilidade e desenvolvimento', 'Análise de mapas temáticos e dados', 'Geografia econômica e comércio internacional'] },
    ]},
    { num: 'Física', time: 'Básico → Avançado', title: 'Física', icon: '⚛️', subs: [
      { name: 'Básico', tasks: ['Grandezas, unidades e notação científica', 'Cinemática: MU e MUV', 'Leis de Newton', 'Trabalho, energia e potência', 'Hidrostática básica'] },
      { name: 'Intermediário', tasks: ['Termologia e calorimetria', 'Óptica geométrica: espelhos e lentes', 'Ondas e som', 'Eletrostática e corrente elétrica', 'Circuitos simples'] },
      { name: 'Avançado', tasks: ['Eletromagnetismo', 'Física moderna: relatividade e quântica', 'Termodinâmica', 'Ondulatória avançada', 'Resolução de problemas estilo vestibular/ENEM'] },
    ]},
    { num: 'Biologia', time: 'Básico → Avançado', title: 'Biologia', icon: '🧬', subs: [
      { name: 'Básico', tasks: ['Citologia: célula e organelas', 'Seres vivos e classificação', 'Ecologia: cadeias e relações', 'Corpo humano: sistemas', 'Reprodução e desenvolvimento'] },
      { name: 'Intermediário', tasks: ['Genética mendeliana e molecular', 'Evolução e seleção natural', 'Botânica e fisiologia vegetal', 'Zoologia: vertebrados e invertebrados', 'Bioquímica celular'] },
      { name: 'Avançado', tasks: ['Biotecnologia e engenharia genética', 'Ecologia avançada e sustentabilidade', 'Fisiologia humana detalhada', 'Genética de populações', 'Questões ambientais e saúde pública'] },
    ]},
    { num: 'Química', time: 'Básico → Avançado', title: 'Química', icon: '⚗️', subs: [
      { name: 'Básico', tasks: ['Matéria, substâncias e misturas', 'Estrutura atômica', 'Tabela periódica', 'Ligações químicas', 'Funções inorgânicas'] },
      { name: 'Intermediário', tasks: ['Reações químicas e balanceamento', 'Estequiometria', 'Soluções e concentração', 'Termoquímica', 'Cinética e equilíbrio'] },
      { name: 'Avançado', tasks: ['Eletroquímica', 'Química orgânica: funções e reações', 'Isomeria', 'Radioatividade', 'Resolução de problemas estilo vestibular/ENEM'] },
    ]},
  ],
}

export const defaultSchool = () => {
  const d = JSON.parse(JSON.stringify(DEF))
  // normaliza tasks -> { t, d }
  d.phases.forEach((p) => {
    if (p.subs) p.subs.forEach((s) => { s.tasks = s.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t)) })
    if (p.tasks) p.tasks = p.tasks.map((t) => (typeof t === 'string' ? { t, d: 0 } : t))
  })
  return d
}