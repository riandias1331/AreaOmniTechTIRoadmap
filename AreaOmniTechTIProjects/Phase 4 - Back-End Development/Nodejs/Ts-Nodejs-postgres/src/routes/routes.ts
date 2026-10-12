import { Router } from 'express'
const route: Router = Router()

import * as userControllerPostgres from '../controllers/userController'
import * as auth from '../middlewares/auth'
import validateUser from '../utils/validator'


//Private
route.get("/users", auth.authMiddleware, userControllerPostgres.getAllUsers)
route.get("/users/:id", auth.authMiddleware, userControllerPostgres.getUserById)
route.put("/users/:id", auth.authMiddleware, validateUser, userControllerPostgres.updateUser)
route.delete("/users", auth.authMiddleware, userControllerPostgres.deleteAll)
route.delete("/users/:id", auth.authMiddleware, userControllerPostgres.deleteUser)

//Public
route.post("/users", validateUser, userControllerPostgres.createUser)




export default route