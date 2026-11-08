import { Router } from 'express';
import * as finance from '../controllers/finance.Controller';
import * as roadmap from '../controllers/roadmap.Controller';
import * as routine from '../controllers/routine.Controller';

const router = Router();

// Rotina (MongoDB)
router.get('/routine', routine.getRoutine);
router.put('/routine', routine.saveRoutine);

// Roadmap (MongoDB)
router.get('/roadmap', roadmap.getRoadmap);
router.put('/roadmap', roadmap.saveRoadmap);

// Finanças (Neon) — rotas fixas antes de /:entity
router.get('/finance', finance.bootstrap);
router.put('/finance/import', finance.importAll);
router.put('/finance/salario', finance.setSalario);
router.get('/finance/:entity', finance.list);
router.post('/finance/:entity', finance.create);
router.put('/finance/:entity/:id', finance.update);
router.delete('/finance/:entity/:id', finance.remove);

export default router;
