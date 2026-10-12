import { Router } from "express";
import { createUser, getUserAll, getUser, updateUser, deleteUserAll, deleteUser} from "../controllers/user.mongoose.controller";

const router = Router();

router.get('/users', getUserAll);
router.get('/users/:id', getUser);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.delete('/users', deleteUserAll);

export default router;