import { useMemo, useState } from 'react';
import { useFinancas } from '../hooks/useFinancas';
import { formatBRL } from '../lib/format';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import styles from './Financas.module.css';

const MESES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESES_LABEL = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

export default function Financas() {
  const { state, setSalario, reset, addItem, updateItem, removeItem } = useFinancas();
  const [toast, setToast] = useState({ msg: '', error: false });
  const [modal, setModal] = useState(null); // { title, fields, initial, onConfirm }

  const showToast = (msg, error = false) => setToast({ msg, error });
  const closeModal = () => setModal(null);

  const totals = useMemo(() => {
    const fixoMeta = state.fixosMeta.reduce((s, i) => s + (i.valor || 0), 0);
    const fixoAtual = state.fixosAtual.reduce((s, i) => s + (i.valor || 0), 0);
    const cartoes = state.cartoesLimite.reduce((s, i) => s + (i.limite || 0), 0);
    const invest = state.investimentos.reduce((s, i) => s + (i.valor || 0), 0);
    const lazer = state.lazer.reduce((s, i) => s + (i.valor || 0), 0);
    const parcelaJun = state.parcelasFuturas.reduce((s, i) => s + (i.jun || 0), 0);
    const saldo = state.salario - fixoAtual - 200;
    return { fixoMeta, fixoAtual, cartoes, invest, lazer, parcelaJun, saldo };
  }, [state]);

  // Helper para abrir modal de edição com campos padrão
  const editFixo = (coll) => (item) => setModal({
    title: 'Editar gasto fixo',
    fields: [
      { key: 'despesa', label: 'Despesa' },
      { key: 'valor', label: 'Valor', type: 'number' },
      { key: 'status', label: 'Status' },
      { key: 'obs', label: 'Observação' },
    ],
    initial: item,
    onConfirm: (v) => { updateItem(coll, item.id, v); closeModal(); showToast('Atualizado!'); },
  });

  const addFixo = (coll, titulo) => () => setModal({
    title: titulo,
    fields: [
      { key: 'despesa', label: 'Despesa' },
      { key: 'valor', label: 'Valor', type: 'number' },
      { key: 'status', label: 'Status' },
      { key: 'obs', label: 'Observação' },
    ],
    initial: { despesa: '', valor: 0, status: '✅ Fixo', obs: '' },
    onConfirm: (v) => { addItem(coll, v); closeModal(); showToast('Adicionado!'); },
  });

  const delFixo = (coll) => (item) => {
    if (confirm('Excluir este item?')) {
      removeItem(coll, item.id);
      showToast('Removido.');
    }
  };

  const money = (k) => (row) => <span className={styles.money}>{formatBRL(row[k])}</span>;

  return (
    <div className={styles.page}>
      {/* Resumo */}
      <Card
        title="💰 Controle Financeiro Mensal"
        actions={
          <>
            <label className={styles.salario}>
              Salário:
              <input
                type="number"
                step="0.01"
                value={state.salario}
                onChange={(e) => setSalario(e.target.value)}
              />
            </label>
            <button
              className={styles.btnDanger}
              onClick={() => {
                if (confirm('Resetar todos os dados financeiros?')) {
                  reset();
                  showToast('Dados resetados.');
                }
              }}
            >
              ↺ Resetar
            </button>
          </>
        }
      >
        <div className={styles.stats}>
          <Stat label="Salário base" value={formatBRL(state.salario)} />
          <Stat label="Total Fixo (meta)" value={formatBRL(totals.fixoMeta)} />
          <Stat label="Total Fixo (atual)" value={formatBRL(totals.fixoAtual)} />
          <Stat label="Limite cartões" value={formatBRL(200)} />
          <Stat label="Saldo p/ investir" value={formatBRL(totals.saldo)} accent={totals.saldo >= 0 ? 'green' : 'red'} />
          <Stat label="Total investimentos" value={formatBRL(totals.invest)} />
          <Stat label="Total lazer" value={formatBRL(totals.lazer)} />
          <Stat label="Parcela Jun/26" value={formatBRL(totals.parcelaJun)} />
        </div>
      </Card>

      {/* Fixos Meta + Atual */}
      <div className={styles.grid2}>
        <Card
          title="🎯 Gastos Fixos (Metas)"
          actions={<button className={styles.btn} onClick={addFixo('fixosMeta', 'Novo Gasto Fixo (Meta)')}>+ Adicionar</button>}
          footer={<>TOTAL META: <strong>{formatBRL(totals.fixoMeta)}</strong></>}
        >
          <Table
            columns={[
              { key: 'despesa', label: 'Despesa' },
              { key: 'valor', label: 'Valor', render: money('valor') },
              { key: 'status', label: 'Status' },
              { key: 'obs', label: 'Obs' },
            ]}
            data={state.fixosMeta}
            onEdit={editFixo('fixosMeta')}
            onDelete={delFixo('fixosMeta')}
          />
        </Card>

        <Card
          title="✅ Gastos Fixos (Atual)"
          actions={<button className={styles.btn} onClick={addFixo('fixosAtual', 'Novo Gasto Fixo (Atual)')}>+ Adicionar</button>}
          footer={<>TOTAL ATUAL: <strong>{formatBRL(totals.fixoAtual)}</strong></>}
        >
          <Table
            columns={[
              { key: 'despesa', label: 'Despesa' },
              { key: 'valor', label: 'Valor', render: money('valor') },
              { key: 'status', label: 'Status' },
              { key: 'obs', label: 'Obs' },
            ]}
            data={state.fixosAtual}
            onEdit={editFixo('fixosAtual')}
            onDelete={delFixo('fixosAtual')}
          />
        </Card>
      </div>

      {/* Cartões + Parcelas */}
      <div className={styles.grid2}>
        <Card
          title="💳 Limite dos Cartões"
          footer={<>TOTAL: <strong>{formatBRL(totals.cartoes)}</strong></>}
        >
          <Table
            columns={[
              { key: 'cartao', label: 'Cartão' },
              { key: 'limite', label: 'Limite', render: money('limite') },
              { key: 'gasto', label: 'Gasto', render: money('gasto') },
              { key: 'status', label: 'Status' },
            ]}
            data={state.cartoesLimite}
            onEdit={(item) => setModal({
              title: 'Editar cartão',
              fields: [
                { key: 'cartao', label: 'Cartão' },
                { key: 'limite', label: 'Limite', type: 'number' },
                { key: 'gasto', label: 'Gasto real', type: 'number' },
                { key: 'status', label: 'Status' },
              ],
              initial: item,
              onConfirm: (v) => { updateItem('cartoesLimite', item.id, v); closeModal(); showToast('Cartão atualizado.'); },
            })}
            onDelete={(item) => { removeItem('cartoesLimite', item.id); showToast('Cartão removido.'); }}
          />
        </Card>

        <Card
          title="📅 Parcelas Futuras"
          footer={<>TOTAL Jun/26: <strong>{formatBRL(totals.parcelaJun)}</strong></>}
        >
          <Table
            columns={[
              { key: 'cartao', label: 'Cartão' },
              ...MESES.map((m, i) => ({ key: m, label: MESES_LABEL[i], render: money(m) })),
            ]}
            data={state.parcelasFuturas}
            onEdit={(item) => setModal({
              title: 'Editar parcelas',
              fields: [
                { key: 'cartao', label: 'Cartão' },
                ...MESES.map((m, i) => ({ key: m, label: MESES_LABEL[i], type: 'number' })),
              ],
              initial: item,
              onConfirm: (v) => { updateItem('parcelasFuturas', item.id, v); closeModal(); showToast('Parcelas atualizadas.'); },
            })}
            onDelete={(item) => { removeItem('parcelasFuturas', item.id); showToast('Removido.'); }}
          />
        </Card>
      </div>

      {/* Investimentos + Metas */}
      <div className={styles.grid2}>
        <Card
          title="📊 Investimentos"
          footer={<>TOTAL: <strong>{formatBRL(totals.invest)}</strong></>}
        >
          <Table
            columns={[
              { key: 'nome', label: 'Investimento' },
              { key: 'valor', label: 'Mensal', render: money('valor') },
              { key: 'prioridade', label: 'Prioridade' },
              { key: 'meta', label: 'Meta' },
            ]}
            data={state.investimentos}
            onEdit={(item) => setModal({
              title: 'Editar investimento',
              fields: [
                { key: 'nome', label: 'Nome' },
                { key: 'valor', label: 'Valor mensal', type: 'number' },
                { key: 'prioridade', label: 'Prioridade' },
                { key: 'meta', label: 'Meta' },
              ],
              initial: item,
              onConfirm: (v) => { updateItem('investimentos', item.id, v); closeModal(); showToast('Salvo.'); },
            })}
            onDelete={(item) => { removeItem('investimentos', item.id); showToast('Removido.'); }}
          />
        </Card>

        <Card title="🏁 Metas Financeiras">
          <Table
            columns={[
              { key: 'nome', label: 'Meta' },
              { key: 'valor', label: 'Valor', render: money('valor') },
              { key: 'concluido', label: 'Concluída?', render: (r) => (r.concluido ? '✅' : '⬜') },
            ]}
            data={state.metas}
            onEdit={(item) => setModal({
              title: 'Editar meta',
              fields: [
                { key: 'nome', label: 'Nome' },
                { key: 'valor', label: 'Valor', type: 'number' },
                { key: 'concluido', label: 'Concluída?', type: 'checkbox' },
              ],
              initial: item,
              onConfirm: (v) => { updateItem('metas', item.id, v); closeModal(); showToast('Salvo.'); },
            })}
            onDelete={(item) => { removeItem('metas', item.id); showToast('Removido.'); }}
          />
        </Card>
      </div>

      {/* Lazer + Aportes */}
      <div className={styles.grid2}>
        <Card
          title="🍕 Lazer / Gastos Variáveis"
          footer={<>TOTAL: <strong>{formatBRL(totals.lazer)}</strong></>}
        >
          <Table
            columns={[
              { key: 'categoria', label: 'Categoria' },
              { key: 'valor', label: 'Valor', render: money('valor') },
              { key: 'obs', label: 'Obs' },
            ]}
            data={state.lazer}
            onEdit={(item) => setModal({
              title: 'Editar lazer',
              fields: [
                { key: 'categoria', label: 'Categoria' },
                { key: 'valor', label: 'Valor', type: 'number' },
                { key: 'obs', label: 'Obs' },
              ],
              initial: item,
              onConfirm: (v) => { updateItem('lazer', item.id, v); closeModal(); showToast('Salvo.'); },
            })}
            onDelete={(item) => { removeItem('lazer', item.id); showToast('Removido.'); }}
          />
        </Card>

        <Card title="📆 Aportes 2026">
          <Table
            columns={[
              { key: 'investimento', label: 'Investimento' },
              ...MESES.map((m, i) => ({
                key: m,
                label: MESES_LABEL[i],
                render: (r) => (r[m] ? formatBRL(r[m]) : '—'),
              })),
              {
                key: 'total',
                label: 'Total',
                render: (r) => {
                  const t = MESES.reduce((s, m) => s + (r[m] || 0), 0);
                  return <strong style={{ color: 'var(--green)' }}>{formatBRL(t)}</strong>;
                },
              },
            ]}
            data={state.aportes}
            onEdit={(item) => setModal({
              title: 'Editar aporte',
              fields: [
                { key: 'investimento', label: 'Investimento' },
                ...MESES.map((m, i) => ({ key: m, label: MESES_LABEL[i], type: 'number' })),
              ],
              initial: item,
              onConfirm: (v) => { updateItem('aportes', item.id, v); closeModal(); showToast('Salvo.'); },
            })}
            onDelete={(item) => { removeItem('aportes', item.id); showToast('Removido.'); }}
          />
        </Card>
      </div>

      {/* Dívidas + Desejos */}
      <div className={styles.grid2}>
        <Card title="📄 Dívidas">
          <Table
            columns={[
              { key: 'item', label: 'Item' },
              { key: 'total', label: 'Total', render: money('total') },
              { key: 'pago', label: 'Pago', render: money('pago') },
              { key: 'status', label: 'Status' },
              { key: 'obs', label: 'Obs' },
            ]}
            data={state.dividas}
            onEdit={(item) => setModal({
              title: 'Editar dívida',
              fields: [
                { key: 'item', label: 'Item' },
                { key: 'total', label: 'Total', type: 'number' },
                { key: 'pago', label: 'Pago', type: 'number' },
                { key: 'status', label: 'Status' },
                { key: 'obs', label: 'Obs' },
              ],
              initial: item,
              onConfirm: (v) => { updateItem('dividas', item.id, v); closeModal(); showToast('Salvo.'); },
            })}
            onDelete={(item) => { removeItem('dividas', item.id); showToast('Removido.'); }}
          />
        </Card>

        <Card title="🎁 Desejos">
          <Table
            columns={[
              { key: 'item', label: 'Item' },
              { key: 'valor', label: 'Valor', render: money('valor') },
              { key: 'comprado', label: 'Comprado?', render: (r) => (r.comprado ? '✅' : '⬜') },
              { key: 'categoria', label: 'Categoria' },
              { key: 'prioridade', label: 'Prioridade' },
            ]}
            data={state.desejos}
            onEdit={(item) => setModal({
              title: 'Editar desejo',
              fields: [
                { key: 'item', label: 'Item' },
                { key: 'valor', label: 'Valor', type: 'number' },
                { key: 'comprado', label: 'Comprado?', type: 'checkbox' },
                { key: 'categoria', label: 'Categoria' },
                { key: 'obs', label: 'Obs' },
                { key: 'prioridade', label: 'Prioridade' },
              ],
              initial: item,
              onConfirm: (v) => { updateItem('desejos', item.id, v); closeModal(); showToast('Salvo.'); },
            })}
            onDelete={(item) => { removeItem('desejos', item.id); showToast('Removido.'); }}
          />
        </Card>
      </div>

      <Modal
        open={!!modal}
        title={modal?.title}
        fields={modal?.fields || []}
        initial={modal?.initial}
        onConfirm={modal?.onConfirm}
        onCancel={closeModal}
      />
      <Toast message={toast.msg} error={toast.error} onClose={() => setToast({ msg: '', error: false })} />
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className={styles.stat}>
      <span>{label}</span>
      <strong style={accent ? { color: `var(--${accent})` } : undefined}>{value}</strong>
    </div>
  );
}