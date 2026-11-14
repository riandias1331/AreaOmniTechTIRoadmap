// Valores iniciais (slug -> linhas). Os ids são gerados pelo Postgres.
export const DEFAULT_SALARIO = 840

export const FINANCE_DEFAULTS = {
  'fixos-meta': [
    { despesa: 'Wi-Fi', valor: 78, status: '✅ Fixo', obs: '' },
    { despesa: 'Dentista', valor: 110, status: '✅ Fixo', obs: '' },
    { despesa: 'Luz', valor: 100, status: '✅ Fixo', obs: '' },
    { despesa: 'Faculdade (Estácio)', valor: 250, status: '✅ Fixo', obs: 'Verificar parcelas atrasadas' },
    { despesa: 'Futebol / Peladas', valor: 30, status: '✅ Fixo', obs: '' },
    { despesa: 'Cartão do Pai (Carrefour)', valor: 250, status: '✅ Fixo', obs: 'Virou conta fixa' },
  ],
  'fixos-atual': [
    { despesa: 'Wi-Fi', valor: 78, status: '✅ Fixo', obs: '' },
    { despesa: 'Dentista', valor: 110, status: '✅ Fixo', obs: '' },
    { despesa: 'Luz', valor: 100, status: '✅ Fixo', obs: '' },
    { despesa: 'Faculdade (Estácio)', valor: 250, status: '✅ Fixo', obs: 'Verificar parcelas atrasadas' },
    { despesa: 'Futebol / Peladas', valor: 30, status: '✅ Fixo', obs: '' },
    { despesa: 'Cartão do Pai (Carrefour)', valor: 205, status: '✅ Fixo', obs: 'Virou conta fixa' },
  ],
  'cartoes-limite': [
    { cartao: 'Cartão Inter', limite: 75, gasto: 0, status: '' },
    { cartao: 'Cartão Bradesco', limite: 177, gasto: 0, status: '' },
    { cartao: 'Cartão Amazon', limite: 113, gasto: 0, status: '' },
  ],
  'parcelas-futuras': [
    { cartao: 'Bradesco', jun: 300, jul: 254, ago: 213, set: 6.92, out: 6.92, nov: 6.92, dez: 6.92 },
    { cartao: 'Inter', jun: 290, jul: 0, ago: 405, set: 291, out: 267, nov: 75, dez: 75 },
    { cartao: 'Amazon', jun: 145, jul: 33.9, ago: 113, set: 33.9, out: 33.9, nov: 110, dez: 66 },
    { cartao: 'Pai (Carrefour)', jun: 250, jul: 250, ago: 250, set: 250, out: 250, nov: 250, dez: 0 },
  ],
  investimentos: [
    { nome: 'Tesouro Direto Selic', valor: 300, prioridade: '🥇 Alta', meta: 'R$ 5.000 (reserva emergência)' },
    { nome: 'S&P 500 (ETF)', valor: 100, prioridade: '🥈 Alta', meta: 'Crescimento LP' },
    { nome: 'Bitcoin', valor: 50, prioridade: '🥉 Média', meta: 'Máx 5% do patrimônio' },
    { nome: 'FIIs', valor: 50, prioridade: '4️⃣ Média', meta: 'Após reserva formada' },
    { nome: 'Ações individuais', valor: 30, prioridade: '5️⃣ Baixa', meta: 'Após reserva formada' },
  ],
  metas: [
    { nome: 'Home', valor: 0, concluido: true },
    { nome: 'R$ 5.000,00', valor: 5000, concluido: true },
    { nome: 'R$ 10.000,00', valor: 10000, concluido: true },
    { nome: 'R$ 15.000,00', valor: 15000, concluido: false },
    { nome: 'R$ 20.000,00', valor: 20000, concluido: false },
    { nome: 'R$ 25.000,00', valor: 25000, concluido: false },
    { nome: 'R$ 30.000,00', valor: 30000, concluido: false },
  ],
  lazer: [
    { categoria: 'Alimentação fora (açaí, churros, lanche)', valor: 50, obs: 'Controlar' },
    { categoria: 'Shopping / compras pessoais', valor: 30, obs: 'Evitar impulso' },
    { categoria: 'Passeios / viagens pequenas', valor: 20, obs: 'Planejar com antecedência' },
  ],
  aportes: [
    { investimento: 'Tesouro Selic', mar: 500 },
    { investimento: 'FIIs', jan: 9.7 },
    { investimento: 'Bitcoin', jan: 100, mai: 100 },
    { investimento: 'Dólar/ETF', jan: 52, mar: 1000 },
  ],
  dividas: [
    { item: 'Roupas', total: 1300, pago: 1300, status: '✅ PAGO', obs: '' },
    { item: 'TV', total: 2500, pago: 2500, status: '✅ PAGO', obs: '' },
    { item: 'Celular', total: 0, pago: 0, status: '✅ PAGO', obs: 'Valor não registrado' },
    { item: 'Xbox One', total: 1100, pago: 1100, status: '✅ PAGO', obs: '' },
  ],
  desejos: [
    { item: 'Mesa', valor: 200, comprado: true, categoria: 'Casa', obs: '', prioridade: '✅ Comprado' },
    { item: 'Fone (básico)', valor: 50, comprado: false, categoria: 'Tecnologia', obs: 'Qualquer bom com fio', prioridade: '🟡 Médio' },
    { item: 'Controle Xbox S/X', valor: 400, comprado: false, categoria: 'Games', obs: 'Series S tem desconto', prioridade: '🟠 Baixo' },
    { item: 'CNH', valor: 0, comprado: false, categoria: 'Documentos', obs: 'Finalizar processo', prioridade: '🔴 Alta' },
    { item: 'Passaporte', valor: 0, comprado: true, categoria: 'Documentos', obs: 'Necessário para viagem', prioridade: '✅ Comprado' },
    { item: 'Cadeira escritório', valor: 0, comprado: true, categoria: 'Casa', obs: 'Pesquisar ergonômica', prioridade: '🟡 Médio' },
  ],
}
