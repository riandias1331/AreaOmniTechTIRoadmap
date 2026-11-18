// controllers/hobbies.Controller.ts
import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/hobbies.service'
import { HttpError } from '../utils/HttpError'

export const getHobbies = asyncHandler(async (_req, res) => {
  res.json(await service.getHobbies())
})

export const saveHobbies = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveHobbies(data))
})