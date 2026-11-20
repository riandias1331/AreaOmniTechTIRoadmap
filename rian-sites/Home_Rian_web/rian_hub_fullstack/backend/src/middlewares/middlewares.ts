import { NextFunction, Request, RequestHandler, Response } from 'express';

/** Encaminha erros de handlers async para o errorHandler. */
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ error: 'Rota não encontrada' });
};
