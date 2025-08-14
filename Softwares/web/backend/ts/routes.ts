// mongo db
        // import { Router } from 'express'
        // const route: Router = Router()


        // import * as userController from '../controllers/user.mogo.controller'
        // import * as auth from '../middlewares/auth'
        // import validateUser from '../utils/validator'


        // //Private Routes
        // route.get('/users', auth.authMiddleware, userController.getUserAll)
        // route.get('/users/:id', auth.authMiddleware, userController.getUser)
        // route.put('/users', auth.authMiddleware, validateUser, userController.updateUser)
        // route.delete('/users/:id', auth.authMiddleware, userController.deleteUser)
        // route.delete('/users', auth.authMiddleware, userController.deleteUserAll)

        // //Public Routes
        // route.post('/users', validateUser, userController.createUser)
        // route.post('/api/register', validateUser, userController.register)
        // route.post('/api/login', userController.login)

        // // Test error
        // route.get('/test-error', (req, res, next) => {
        // try {
        //     throw new Error('Erro async via next')
        // } catch (err) {
        //     next(err)
        // }
        // })

        // export default route

// postgres

        // import express from 'express';
        // import { 
        //     getAllUsers, 
        //     createUser, 
        //     getUserById, 
        //     updateUser, 
        //     deleteUser, 
        //     deleteAll 
        // } from '../controllers/userController';
        // import * as auth from '../middlewares/auth';
        // import validator from '../utils/validator';

        // const router: express.Router = express.Router();

        // // Tipagem para os middlewares (opcional, mas recomendado)
        // type Middleware = (
        //     req: express.Request,
        //     res: express.Response,
        //     next: express.NextFunction
        // ) => void;

        // // Private routes
        // router.get('/users', auth.authMiddleware as Middleware, getAllUsers);
        // router.get('/users/:id', auth.authMiddleware as Middleware, getUserById);
        // router.put('/users/:id', auth.authMiddleware as Middleware, updateUser);
        // router.delete('/users/:id', auth.authMiddleware as Middleware, deleteUser);
        // router.delete('/users/', auth.authMiddleware as Middleware, deleteAll);

        // // Public routes
        // router.post('/users', validator as Middleware, createUser);

        // export default router;




        // postgres2
        // import express from 'express';
        // import { 
        //     getAllUsers, 
        //     createUser, 
        //     getUserById, 
        //     updateUser, 
        //     deleteUser, 
        //     deleteAll 
        // } from '../controllers/userController';
        // import { authMiddleware } from '../middlewares/auth';
        // import validator from '../utils/validator';

        // const router = express.Router();

        // // Private routes
        // router.get('/users', authMiddleware, getAllUsers);
        // router.get('/users/:id', authMiddleware, getUserById);
        // router.put('/users/:id', authMiddleware, updateUser);
        // router.delete('/users/:id', authMiddleware, deleteUser);
        // router.delete('/users/', authMiddleware, deleteAll);

        // // Public routes
        // router.post('/users', validator, createUser);

        // export default router;