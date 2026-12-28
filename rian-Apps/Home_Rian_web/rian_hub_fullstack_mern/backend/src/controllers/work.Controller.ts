import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/work.service'
import { HttpError } from '../utils/HttpError'

export const getWork = asyncHandler(async (_req, res) => {
  res.json(await service.getWork())
})

export const saveWork = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveWork(data))
})