import { Router } from 'express';
import * as routine from './controllers/routine.controller';
import * as roadmap from './controllers/roadmap.controller';
import * as finance from './controllers/finance.controller';
import * as status from './controllers/status.controller';

export const router = Router();

router.get('/health', status.health);

router.get('/routine', routine.get);
router.put('/routine', routine.put);

router.get('/roadmap', roadmap.get);
router.put('/roadmap', roadmap.put);

// finanças (as rotas fixas vêm antes de /:entity)
router.get('/finance', finance.bootstrap);
router.put('/finance/import', finance.importAll);
router.put('/finance/salario', finance.setSalario);
router.get('/finance/:entity', finance.list);
router.post('/finance/:entity', finance.create);
router.put('/finance/:entity/:id', finance.update);
router.delete('/finance/:entity/:id', finance.remove);
