import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Service, Appointment } from './models.js';
import { protect, adminOnly } from './middleware.js';

const r = Router();
const sign = (u) => jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const wrap = (fn) => (req, res) => fn(req, res).catch((e) => res.status(500).json({ error: e.message }));

// horários: 09:00 às 17:30, de 30 em 30 min
const SLOTS = Array.from({ length: 18 }, (_, i) => {
  const m = 9 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
});

// ---------- AUTH ----------
r.post('/auth/register', wrap(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ error: 'Dados inválidos (senha com no mínimo 6 caracteres)' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ error: 'E-mail já cadastrado' });
  const u = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ token: sign(u), user: pub(u) });
}));

r.post('/auth/login', wrap(async (req, res) => {
  const u = await User.findOne({ email: (req.body.email || '').toLowerCase() });
  if (!u || !(await bcrypt.compare(req.body.password || '', u.password)))
    return res.status(401).json({ error: 'E-mail ou senha incorretos' });
  res.json({ token: sign(u), user: pub(u) });
}));

r.get('/auth/me', protect, wrap(async (req, res) => {
  const u = await User.findById(req.user.id);
  if (!u) return res.status(401).json({ error: 'Usuário não encontrado' });
  res.json(pub(u));
}));

// ---------- SERVIÇOS ----------
r.get('/services', wrap(async (_, res) => res.json(await Service.find().sort('name'))));
r.post('/services', protect, adminOnly, wrap(async (req, res) => {
  const { name, price, duration } = req.body;
  res.status(201).json(await Service.create({ name, price, duration }));
}));
r.put('/services/:id', protect, adminOnly, wrap(async (req, res) => {
  const { name, price, duration } = req.body;
  res.json(await Service.findByIdAndUpdate(req.params.id, { name, price, duration }, { new: true }));
}));
r.delete('/services/:id', protect, adminOnly, wrap(async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.status(204).end();
}));

// ---------- AGENDAMENTOS ----------
r.get('/appointments/slots', wrap(async (req, res) => {
  const taken = (await Appointment.find({ date: req.query.date, status: { $ne: 'cancelado' } })).map((a) => a.time);
  res.json(SLOTS.filter((s) => !taken.includes(s)));
}));

r.post('/appointments', protect, wrap(async (req, res) => {
  const { service, date, time } = req.body;
  if (!SLOTS.includes(time) || !/^\d{4}-\d{2}-\d{2}$/.test(date || ''))
    return res.status(400).json({ error: 'Data ou horário inválido' });
  if (new Date(`${date}T${time}:00`) < new Date()) return res.status(400).json({ error: 'Horário no passado' });
  if (!(await Service.exists({ _id: service }))) return res.status(404).json({ error: 'Serviço não encontrado' });
  if (await Appointment.exists({ date, time, status: { $ne: 'cancelado' } }))
    return res.status(409).json({ error: 'Esse horário acabou de ser ocupado' });
  res.status(201).json(await Appointment.create({ client: req.user.id, service, date, time }));
}));

r.get('/appointments/mine', protect, wrap(async (req, res) =>
  res.json(await Appointment.find({ client: req.user.id }).populate('service').sort('-date -time'))));

r.patch('/appointments/:id/cancel', protect, wrap(async (req, res) => {
  const a = await Appointment.findOne({ _id: req.params.id, client: req.user.id });
  if (!a) return res.status(404).json({ error: 'Agendamento não encontrado' });
  a.status = 'cancelado';
  res.json(await a.save());
}));

r.get('/appointments', protect, adminOnly, wrap(async (_, res) =>
  res.json(await Appointment.find().populate('service').populate('client', 'name email').sort('date time'))));

r.patch('/appointments/:id/status', protect, adminOnly, wrap(async (req, res) => {
  if (!['agendado', 'concluido', 'cancelado'].includes(req.body.status))
    return res.status(400).json({ error: 'Status inválido' });
  res.json(await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }));
}));

export default r;
