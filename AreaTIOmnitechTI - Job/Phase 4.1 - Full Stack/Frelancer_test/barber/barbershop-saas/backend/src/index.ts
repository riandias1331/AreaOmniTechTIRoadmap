import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { env } from '@/config/env';
import { logger } from '@/utils/logger';
import { errorHandler } from '@/middleware/errorHandler';
import { routes } from '@/routes';
import swaggerSpec from '../swagger.json' assert { type: 'json' };

const app = express();

// ============================================
// Middleware de Segurança
// ============================================
app.use(helmet());
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  })
);

// ============================================
// Rate Limiting
// ============================================
const limiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW * 60 * 1000,
  max: env.RATE_LIMIT_MAX_REQUESTS,
  message: 'Muitas requisições, tente novamente mais tarde.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// ============================================
// Parsing
// ============================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ============================================
// Documentação Swagger
// ============================================
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  swaggerOptions: {
    supportedSubmitMethods: ['get', 'post', 'put', 'delete', 'patch'],
  },
}));

// ============================================
// Health Check
// ============================================
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============================================
// Rotas
// ============================================
app.use('/api', routes);

// ============================================
// 404 Handler
// ============================================
app.use((_req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: _req.path,
  });
});

// ============================================
// Error Handler (deve ser último middleware)
// ============================================
app.use(errorHandler);

// ============================================
// Iniciar Servidor
// ============================================
const startServer = async () => {
  try {
    app.listen(env.PORT, () => {
      logger.info(`🚀 Servidor rodando em http://localhost:${env.PORT}`);
      logger.info(`📚 Documentação: http://localhost:${env.PORT}/api/docs`);
      logger.info(`Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    logger.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

startServer();

export default app;
