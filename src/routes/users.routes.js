import { Router } from 'express';
import { authRequired, requireRole } from '../middlewares/auth.js';
import { listUsers, getUser, createUser, deleteUser } from '../controllers/users.controller.js';

const router = Router();

router.get('/', authRequired, requireRole('admin'), listUsers);
router.get('/:id', authRequired, getUser);
router.post('/', authRequired, requireRole('admin'), createUser);
router.delete('/:id', authRequired, requireRole('admin'), deleteUser);

export default router;
