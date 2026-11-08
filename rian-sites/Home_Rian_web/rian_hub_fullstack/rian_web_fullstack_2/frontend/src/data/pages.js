// Cada página do hub. Para adicionar uma nova, basta incluir um item aqui.
// `href` aponta para os HTMLs antigos em /public (migre para componentes React quando quiser).
export const pages = [
  {
    id: 'rotina',
    title: 'Rotina',
    description:
      'Hábitos, tarefas do dia, treinos, estudos, lazer e revisões — seu painel de alta performance.',
    icon: 'fa-shield-alt',
    href: './Routine_habits.html',
    color: 'green',
  },
  {
    id: 'roadmap',
    title: 'Roadmap TI',
    description:
      'AreaTIOmnitech — mapa de domínios, fases de estudo e progresso da jornada em TI.',
    icon: 'fa-code',
    href: './Areatiomnitech.html',
    color: 'accent',
  },
  {
    id: 'financas',
    title: 'Finanças',
    description:
      'Controle de gastos, orçamento, receitas e a evolução do seu patrimônio mês a mês.',
    icon: 'fa-coins',
    href: './Finance.html',
    color: 'gold',
  },
]
