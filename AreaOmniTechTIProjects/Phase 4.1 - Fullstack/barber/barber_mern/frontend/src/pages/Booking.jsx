import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api';

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

export default function Booking() {
  const nav = useNavigate();
  const [services, setServices] = useState([]);
  const [service, setService] = useState('');
  const [date, setDate] = useState(today());
  const [slots, setSlots] = useState([]);
  const [time, setTime] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => { api.get('/services').then((r) => setServices(r.data)); }, []);
  useEffect(() => {
    setTime('');
    api.get('/appointments/slots', { params: { date } }).then((r) => {
      const now = new Date();
      setSlots(r.data.filter((s) => new Date(`${date}T${s}:00`) > now));
    });
  }, [date]);

  const book = async () => {
    setErr('');
    try { await api.post('/appointments', { service, date, time }); nav('/meus'); }
    catch (e) { setErr(errMsg(e)); }
  };

  return (
    <div className="card">
      <h2>Agendar horário</h2>
      <h3>1. Serviço</h3>
      <div className="grid">
        {services.map((s) => (
          <button key={s._id} className={`opt ${service === s._id ? 'on' : ''}`} onClick={() => setService(s._id)}>
            <strong>{s.name}</strong><span>R$ {s.price.toFixed(2)} · {s.duration} min</span>
          </button>
        ))}
      </div>
      <h3>2. Data</h3>
      <input type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
      <h3>3. Horário</h3>
      <div className="grid small">
        {slots.length ? slots.map((s) => (
          <button key={s} className={`opt ${time === s ? 'on' : ''}`} onClick={() => setTime(s)}>{s}</button>
        )) : <p>Sem horários disponíveis neste dia.</p>}
      </div>
      {err && <p className="error">{err}</p>}
      <button disabled={!service || !time} onClick={book}>Confirmar agendamento</button>
    </div>
  );
}
