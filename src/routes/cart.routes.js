import { Router } from 'express';
import { authRequired } from '../middlewares/auth.js';
import { getCart, createOrUpdateCart, removeFromCart, cartTotal } from '../controllers/cart.controller.js';

const router = Router();

router.get('/:usuarioId', authRequired, getCart);
router.post('/:usuarioId', authRequired, createOrUpdateCart);
router.delete('/:usuarioId', authRequired, removeFromCart);
router.get('/:usuarioId/total', authRequired, cartTotal);

export default router;
