import { Router } from 'express';
import { authRequired, requireRole } from '../middlewares/auth.js';
import { listCategories, createCategory, updateCategory, deleteCategory, categoryStats } from '../controllers/categories.controller.js';

const router = Router();

router.get('/', listCategories);
router.get('/stats', categoryStats);

router.post('/', authRequired, requireRole('admin'), createCategory);
router.put('/:id', authRequired, requireRole('admin'), updateCategory);
router.delete('/:id', authRequired, requireRole('admin'), deleteCategory);

export default router;
