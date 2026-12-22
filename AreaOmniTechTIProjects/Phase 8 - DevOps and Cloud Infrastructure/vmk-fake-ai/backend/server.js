require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/ai', require('./src/routes/aiRoutes'));
app.use('/api/conversations', require('./src/routes/conversationRoutes'));

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'VMK AI API' });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`🚀 VMK AI rodando na porta ${PORT}`);
});