import { asyncHandler } from '../middlewares/middlewares';
import * as service from '../services/finance.service';
import { parseId } from '../utils/validator';

export const bootstrap = asyncHandler(async (_req, res) => {
  res.json(await service.getBootstrap());
});

export const importAll = asyncHandler(async (req, res) => {
  res.json(await service.importAll(req.body));
});

export const setSalario = asyncHandler(async (req, res) => {
  res.json({ salario: await service.setSalario(req.body?.salario) });
});

export const list = asyncHandler(async (req, res) => {
  res.json(await service.list(req.params.entity));
});

export const create = asyncHandler(async (req, res) => {
  res.status(201).json(await service.create(req.params.entity, req.body));
});

export const update = asyncHandler(async (req, res) => {
  res.json(await service.update(req.params.entity, parseId(req.params.id), req.body));
});

export const remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.entity, parseId(req.params.id));
  res.status(204).end();
});


export const getPlanilha = asyncHandler(async (_req, res) => {
  res.json({ planilha: await service.getPlanilha() });
});

export const setPlanilha = asyncHandler(async (req, res) => {
  res.json({ planilha: await service.setPlanilha(req.body?.planilha) });
});