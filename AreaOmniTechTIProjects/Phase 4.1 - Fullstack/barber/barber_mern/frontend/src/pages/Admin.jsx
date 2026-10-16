import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';

const empty = { name: '', price: '', duration: 30 };
const fmt = (d) => d.split('-').reverse().join('/');

export default function Admin() {
  const [appts, setAppts] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [err, setErr] = useState('');

  const load = () => {
    api.get('/appointments').then((r) => setAppts(r.data));
    api.get('/services').then((r) => setServices(r.data));
  };
  useEffect(load, []);

  const setStatus = async (id, status) => { await api.patch(`/appointments/${id}/status`, { status }); load(); };
  const save = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const body = { ...form, price: Number(form.price), duration: Number(form.duration) };
      await (editing ? api.put(`/services/${editing}`, body) : api.post('/services', body));
      setForm(empty); setEditing(null); load();
    } catch (x) { setErr(errMsg(x)); }
  };
  const remove = async (id) => { if (confirm('Excluir serviço?')) { await api.delete(`/services/${id}`); load(); } };
  const edit = (s) => { setEditing(s._id); setForm({ name: s.name, price: s.price, duration: s.duration }); };

  return (
    <>
      <div className="card">
        <h2>Agenda</h2>
        {!appts.length && <p>Nenhum agendamento.</p>}
        {appts.map((a) => (
          <div key={a._id} className="row">
            <div>
              <strong>{fmt(a.date)} {a.time}</strong> — {a.service?.name ?? '—'}<br />
              {a.client?.name} <small>({a.client?.email})</small>
            </div>
            <span className={`tag ${a.status}`}>{a.status}</span>
            {a.status === 'agendado' && (
              <div>
                <button onClick={() => setStatus(a._id, 'concluido')}>Concluir</button>{' '}
                <button className="danger" onClick={() => setStatus(a._id, 'cancelado')}>Cancelar</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Serviços</h2>
        <form className="inline" onSubmit={save}>
          <input placeholder="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input type="number" step="0.01" min="0" placeholder="Preço" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input type="number" min="5" placeholder="Min" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          <button>{editing ? 'Salvar' : 'Adicionar'}</button>
          {editing && <button type="button" className="link" onClick={() => { setEditing(null); setForm(empty); }}>Cancelar</button>}
        </form>
        {err && <p className="error">{err}</p>}
        {services.map((s) => (
          <div key={s._id} className="row">
            <div><strong>{s.name}</strong> — R$ {s.price.toFixed(2)} · {s.duration} min</div>
            <div>
              <button onClick={() => edit(s)}>Editar</button>{' '}
              <button className="danger" onClick={() => remove(s._id)}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
