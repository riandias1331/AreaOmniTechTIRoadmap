import { useEffect, useState } from 'react';
import api from '../api';

const fmt = (d) => d.split('-').reverse().join('/');

export default function MyAppointments() {
  const [list, setList] = useState([]);
  const load = () => api.get('/appointments/mine').then((r) => setList(r.data));
  useEffect(() => { load(); }, []);
  const cancel = async (id) => { if (confirm('Cancelar este horário?')) { await api.patch(`/appointments/${id}/cancel`); load(); } };

  return (
    <div className="card">
      <h2>Meus horários</h2>
      {!list.length && <p>Você ainda não tem agendamentos.</p>}
      {list.map((a) => (
        <div key={a._id} className="row">
          <div><strong>{a.service?.name ?? 'Serviço removido'}</strong><br />{fmt(a.date)} às {a.time}</div>
          <span className={`tag ${a.status}`}>{a.status}</span>
          {a.status === 'agendado' && <button className="danger" onClick={() => cancel(a._id)}>Cancelar</button>}
        </div>
      ))}
    </div>
  );
}
