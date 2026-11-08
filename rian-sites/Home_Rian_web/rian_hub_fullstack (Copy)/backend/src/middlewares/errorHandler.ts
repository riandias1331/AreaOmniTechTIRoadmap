import { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/HttpError';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction): void => {
  const status =
    err instanceof HttpError
      ? err.status
      : typeof err?.status === 'number'
        ? err.status // ex.: JSON inválido (body-parser)
        : ['ValidationError', 'CastError'].includes(err?.name)
          ? 400
          : 500;

  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Erro interno do servidor' : err.message });
};

export default errorHandler;
