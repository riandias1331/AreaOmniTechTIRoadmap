import { HttpError, asyncHandler } from '../utils/http';
import * as svc from '../services/finance.service';

const parseId = (v: string): number => {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0) throw new HttpError(400, 'ID inválido');
  return n;
};

export const bootstrap = asyncHandler(async (_req, res) => {
  res.json(await svc.getBootstrap());
});

export const importAll = asyncHandler(async (req, res) => {
  res.json(await svc.importAll(req.body));
});

export const setSalario = asyncHandler(async (req, res) => {
  res.json({ salario: await svc.setSalario(req.body?.salario) });
});

export const list = asyncHandler(async (req, res) => {
  res.json(await svc.list(req.params.entity));
});

export const create = asyncHandler(async (req, res) => {
  res.status(201).json(await svc.create(req.params.entity, req.body));
});

export const update = asyncHandler(async (req, res) => {
  res.json(await svc.update(req.params.entity, parseId(req.params.id), req.body));
});

export const remove = asyncHandler(async (req, res) => {
  await svc.remove(req.params.entity, parseId(req.params.id));
  res.status(204).end();
});
