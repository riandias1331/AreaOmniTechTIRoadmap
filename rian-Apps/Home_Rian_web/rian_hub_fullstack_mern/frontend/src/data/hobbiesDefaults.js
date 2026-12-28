// Hobbies — estrutura idêntica ao DEF do HTML.
// Salvo no Mongo como { key: 'default', data: { hero, stats, cs, ck, tl } }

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
    badge: '🎨 Hobbies · Games, Carros, Esportes & Tech',
    name: 'Hobbies',
    tag: 'O que eu faço por prazer: games, carros, esportes, tecnologia e jogos de mesa. Aqui é o meu lado fora do trabalho.',
    chips: ['Games', 'Carros', 'Esportes', 'Tecnologia', 'Xadrez', 'Poker'],
  },
  stats: [
    { v: '🎮', l: 'Games' },
    { v: '🏎️', l: 'Carros' },
    { v: '⚽', l: 'Esportes' },
    { v: '🧠', l: 'Xadrez & Poker' },
  ],
  cs: {
    games: {
      t: 'Games', s: 'Consoles, franquias e jogos que marcaram.',
      cards: [
        L('🎮', 'PlayStation', null, ['PS2', 'PS4', 'PS5', 'God of War (Kratos)', 'The Last of Us', 'Uncharted']),
        L('🕹️', 'Xbox', null, ['Xbox 360', 'Xbox One', 'Xbox Series X/S', 'Forza Horizon', 'Halo', 'Gears of War']),
        L('🏎️', 'EA & Rockstar', null, ['FIFA / EA FC', 'Need for Speed', 'Battlefield', 'GTA (Rockstar)', 'Red Dead Redemption']),
        L('🔫', 'FPS & Ação', null, ['Call of Duty (COD)', 'Mortal Kombat', 'Resident Evil (Leon S. Kennedy)', 'Battlefield', 'Halo']),
        L('💥', 'Franquias', null, ['GTA V', 'God of War Ragnarök', 'Forza Horizon 5', 'Resident Evil 4 Remake', 'Mortal Kombat 1']),
        L('🕹️', 'Retro & Clássicos', null, ['PS2 (clássicos)', 'Xbox 360 (clássicos)', 'Mortal Kombat clássico', 'GTA San Andreas', 'God of War original']),
      ],
    },
    carros: {
      t: 'Carros', s: 'Marcas e modelos dos sonhos.',
      cards: [
        L('🏎️', 'Ferrari', null, ['LaFerrari', 'SF90 Stradale', 'F8 Tributo', 'Roma']),
        L('🐂', 'Lamborghini', null, ['Veneno', 'Aventador', 'Huracán', 'Urus']),
        L('⭐', 'Mercedes', null, ['AMG GT', 'Classe C', 'Classe E', 'G-Class']),
        L('🏁', 'Porsche', null, ['911', 'Cayenne', 'Panamera', 'Taycan']),
        L('🔵', 'BMW', null, ['i8', 'M3', 'M5', 'X5']),
        L('🔴', 'Audi', null, ['R8', 'RS6', 'A3', 'Q5']),
        L('💎', 'Bugatti', null, ['Chiron', 'Veyron', 'Divo', 'Centodieci']),
      ],
    },
    esportes: {
      t: 'Esportes', s: 'O que eu curto assistir e praticar.',
      cards: [
        L('⚽', 'Futebol', null, ['Futebol de campo', 'Futsal', 'Fut7', 'Galo (Atlético-MG)']),
        L('🏀', 'Basquete', null, ['NBA', 'Basquete de rua', 'Ligas']),
        L('🥊', 'Lutas', null, ['Boxe', 'Jiu-Jitsu', 'MMA', 'Muay Thai']),
        L('🏎️', 'F1', null, ['Fórmula 1', 'Mundial de pilotos', 'Equipes']),
        L('🏈', 'Futebol Americano', null, ['NFL', 'Super Bowl', 'Times']),
        L('🏐', 'Outros', null, ['Vôlei', 'Tênis', 'Surfe']),
      ],
    },
    tecnologia: {
      t: 'Tecnologia', s: 'Big techs, espaço e o futuro.',
      cards: [
        L('🚀', 'SpaceX', null, ['Foguetes reutilizáveis', 'Starship', 'Starlink']),
        L('🤖', 'Anthropic', null, ['Claude', 'IA segura', 'Pesquisa']),
        L('🔍', 'Google', null, ['Android', 'IA (Gemini)', 'Cloud']),
        L('🪟', 'Microsoft', null, ['Windows', 'Azure', 'Xbox', 'IA']),
        L('🍎', 'Apple', null, ['iPhone', 'Mac', 'Vision Pro']),
        L('📦', 'Amazon', null, ['AWS', 'E-commerce', 'Alexa']),
        L('⚡', 'Tesla', null, ['Carros elétricos', 'Autopilot', 'Energia solar']),
      ],
    },
    mesa: {
      t: 'Jogos de Mesa & Estratégia', s: 'Xadrez, poker e afins.',
      cards: [
        L('♟️', 'Xadrez', null, ['Aberturas', 'Táticas', 'Finais', 'Partidas online']),
        L('🃏', 'Poker', null, ["Texas Hold'em", 'Estratégia', 'Torneios', 'Cash games']),
        L('🀄', 'Sinuca', null, ['Sinuca de mesa', 'Bola 8', 'Snooker']),
        L('🎲', 'Outros', null, ['Damas', 'Gamão', 'Jogos de tabuleiro']),
      ],
    },
  },
  ck: {
    hoje: {
      t: 'Fazer hoje (Hobbies)', s: 'Um pouco de lazer todo dia é saúde mental.',
      groups: [
        { n: 'Games', c: '#7fa9d0', tasks: [{ t: 'Jogar 1 partida (30min)', d: 0 }, { t: 'Avançar em um jogo', d: 0 }] },
        { n: 'Esportes', c: '#4f9e7a', tasks: [{ t: 'Assistir 1 jogo ou treino', d: 0 }, { t: 'Praticar 1 esporte', d: 0 }] },
        { n: 'Estudo', c: '#e8b86b', tasks: [{ t: 'Estudar 15min de xadrez', d: 0 }, { t: 'Ver 1 vídeo de tech', d: 0 }] },
        { n: 'Lazer', c: '#a78bda', tasks: [{ t: 'Assistir 1 episódio/filme', d: 0 }, { t: 'Ouvir música', d: 0 }] },
      ],
    },
  },
  tl: {
    t: 'Marcos e conquistas', s: 'O que já fiz e o que quero fazer no mundo dos hobbies.',
    years: [
      { a: 'Conquistas', y: 'Já realizado', now: 1, tasks: [
        { t: 'Jogar God of War (PS2/PS4)', d: 0 },
        { t: 'Jogar GTA V', d: 0 },
        { t: 'Jogar Forza Horizon', d: 0 },
        { t: 'Jogar Resident Evil 4', d: 0 },
        { t: 'Assistir F1', d: 0 },
        { t: 'Jogar futebol e futsal', d: 0 },
        { t: 'Praticar boxe/jiu-jitsu', d: 0 },
        { t: 'Jogar xadrez online', d: 0 },
      ]},
      { a: 'Metas', y: 'Próximos passos', tasks: [
        { t: 'Comprar PS5 (ou Series X)', d: 0 },
        { t: 'Montar setup gamer', d: 0 },
        { t: 'Ir a um GP de F1', d: 0 },
        { t: 'Fazer aula de muay thai', d: 0 },
        { t: 'Participar de torneio de poker', d: 0 },
        { t: 'Jogar em torneio de xadrez', d: 0 },
      ]},
    ],
  },
}

export const defaultHobbies = () => {
  const d = JSON.parse(JSON.stringify(DEF))
  Object.values(d.cs).forEach((sec) => {
    sec.cards.forEach((c) => { for (const k in c) if (c[k] == null) delete c[k] })
  })
  return d
}