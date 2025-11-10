import { Router } from 'express';
import { authRequired, requireRole } from '../middlewares/auth.js';
import { listProducts, filterProducts, createProduct, getProduct, updateProduct, deleteProduct, patchStock, topProducts } from '../controllers/products.controller.js';

const router = Router();

router.get('/', listProducts);
router.get('/filtro', filterProducts);
router.get('/top', topProducts);
router.get('/:id', getProduct);

router.post('/', authRequired, requireRole('admin'), createProduct);
router.put('/:id', authRequired, requireRole('admin'), updateProduct);
router.delete('/:id', authRequired, requireRole('admin'), deleteProduct);
router.patch('/:id/stock', authRequired, requireRole('admin'), patchStock);

export default router;
