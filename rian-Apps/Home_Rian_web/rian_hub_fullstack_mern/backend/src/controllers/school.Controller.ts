import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/school.service'
import { HttpError } from '../utils/HttpError'

export const getSchool = asyncHandler(async (_req, res) => {
  res.json(await service.getSchool())
})

export const saveSchool = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveSchool(data))
})