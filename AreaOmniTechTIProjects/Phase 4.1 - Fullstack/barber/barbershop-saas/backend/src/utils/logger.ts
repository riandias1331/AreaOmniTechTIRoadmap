import pino from 'pino';
import { env } from '@/config/env';

const logLevel = env.LOG_LEVEL;

export const logger = pino(
  {
    level: logLevel,
    transport: env.NODE_ENV === 'development'
      ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
            ignore: 'pid,hostname',
            singleLine: false,
            translateTime: 'HH:MM:ss Z',
          },
        }
      : undefined,
  },
);

export default logger;
