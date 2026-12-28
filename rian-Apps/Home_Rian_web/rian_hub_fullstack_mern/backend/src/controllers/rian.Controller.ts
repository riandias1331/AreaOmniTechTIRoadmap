import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/rian.service'
import { HttpError } from '../utils/HttpError'

export const getRian = asyncHandler(async (_req, res) => {
  res.json(await service.getRian())
})

export const saveRian = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveRian(data))
})