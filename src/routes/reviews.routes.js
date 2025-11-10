import { Router } from 'express';
import { authRequired } from '../middlewares/auth.js';
import { listReviews, reviewsByProduct, topAverages, createReview } from '../controllers/reviews.controller.js';

const router = Router();

router.get('/', listReviews);
router.get('/product/:productId', reviewsByProduct);
router.get('/top', topAverages);
router.post('/', authRequired, createReview);

export default router;
