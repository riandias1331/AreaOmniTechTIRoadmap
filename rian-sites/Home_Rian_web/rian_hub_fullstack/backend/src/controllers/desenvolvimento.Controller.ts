import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/desenvolvimento.service'
import { HttpError } from '../utils/HttpError'

export const getDesenvolvimento = asyncHandler(async (_req, res) => {
  res.json(await service.getDesenvolvimento())
})

export const saveDesenvolvimento = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveDesenvolvimento(data))
})