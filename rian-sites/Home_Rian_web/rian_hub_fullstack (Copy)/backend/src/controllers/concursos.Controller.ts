import { asyncHandler } from '../middlewares/middlewares'
import * as service from '../services/concursos.service'
import { HttpError } from '../utils/HttpError'

export const getConcursos = asyncHandler(async (_req, res) => {
  res.json(await service.getConcursos())
})

export const saveConcursos = asyncHandler(async (req, res) => {
  const data = req.body?.data
  if (!data || typeof data !== 'object') throw new HttpError(400, 'Payload inválido: esperado { data }')
  res.json(await service.saveConcursos(data))
})
