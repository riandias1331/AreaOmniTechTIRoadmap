import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { router } from './routes';
import * as status from './controllers/status.controller';
import { env } from './utils/env';
import { errorHandler, notFound } from './utils/http';

export const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));

app.get('/', status.page);
app.use('/api', router);

app.use(notFound);
app.use(errorHandler);
