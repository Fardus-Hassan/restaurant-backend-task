import { Router } from 'express';
import { getMenu, getCategories, seedData } from '../controllers/menuController';

const router = Router();

router.get('/menu', getMenu);
router.get('/categories', getCategories);
router.get('/seed', seedData);        // এটা GET করলাম যাতে ব্রাউজারে খোলে

export default router;