import { Router } from 'express';
import { authRequired, requireRole } from '../middlewares/auth.js';
import { listOrders, createOrder, ordersByUser, updateStatus, orderStats } from '../controllers/orders.controller.js';

const router = Router();

router.get('/', authRequired, requireRole('admin'), listOrders);
router.post('/', authRequired, createOrder);
router.get('/user/:userId', authRequired, ordersByUser);
router.get('/stats', authRequired, requireRole('admin'), orderStats);
router.patch('/:id/status', authRequired, requireRole('admin'), updateStatus);

export default router;
