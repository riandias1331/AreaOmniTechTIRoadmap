import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User, Service } from './models.js';

await mongoose.connect(process.env.MONGO_URL);
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD && !(await User.findOne({ email: ADMIN_EMAIL.toLowerCase() }))) {
  await User.create({ name: 'Admin', email: ADMIN_EMAIL, password: await bcrypt.hash(ADMIN_PASSWORD, 10), role: 'admin' });
  console.log('Admin criado:', ADMIN_EMAIL);
}
if (!(await Service.countDocuments())) {
  await Service.insertMany([
    { name: 'Corte', price: 40, duration: 30 },
    { name: 'Barba', price: 30, duration: 30 },
    { name: 'Corte + Barba', price: 65, duration: 60 },
  ]);
  console.log('Serviços iniciais criados');
}
await mongoose.disconnect();
