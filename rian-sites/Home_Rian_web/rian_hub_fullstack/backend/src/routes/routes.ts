import { Router } from 'express';
import * as finance from '../controllers/finance.Controller';
import * as roadmap from '../controllers/roadmap.Controller';
import * as routine from '../controllers/routine.Controller';
import * as hobbies from '../controllers/hobbies.Controller';
import * as rian from '../controllers/rian.Controller'
import * as school from '../controllers/school.Controller'
import * as desenvolv from '../controllers/desenvolvimento.Controller'
import * as work from '../controllers/work.Controller'


const router = Router();

// Rotina (MongoDB)
router.get('/routine', routine.getRoutine);
router.put('/routine', routine.saveRoutine);

// Roadmap (MongoDB)
router.get('/roadmap', roadmap.getRoadmap);
router.put('/roadmap', roadmap.saveRoadmap);

// // Finanças (Neon) — rotas fixas antes de /:entity
router.get('/finance', finance.bootstrap);
router.put('/finance/import', finance.importAll);
router.put('/finance/salario', finance.setSalario);
router.get('/finance/planilha', finance.getPlanilha);     // <-- nova
router.put('/finance/planilha', finance.setPlanilha);     // <-- nova
router.get('/finance/:entity', finance.list);
router.post('/finance/:entity', finance.create);
router.put('/finance/:entity/:id', finance.update);
router.delete('/finance/:entity/:id', finance.remove);



// Rian (MongoDB)
router.get('/rian', rian.getRian)
router.put('/rian', rian.saveRian)

// Hobbies (MongoDB)
router.get('/hobbies', hobbies.getHobbies)
router.put('/hobbies', hobbies.saveHobbies)


// Escola (MongoDB)
router.get('/school', school.getSchool)
router.put('/school', school.saveSchool)

// Desenvolvimento Pessoal (MongoDB)
router.get('/desenvolvimento', desenvolv.getDesenvolvimento)
router.put('/desenvolvimento', desenvolv.saveDesenvolvimento)

// Work (MongoDB)
router.get('/work', work.getWork)
router.put('/work', work.saveWork)

export default router;
