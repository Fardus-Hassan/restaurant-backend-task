import { Router } from 'express';
import menuRoutes from './menuRoutes';
import reservationRoutes from './reservationRoutes';

const router = Router();

router.use('/', menuRoutes);           // /api/menu, /api/categories, /api/seed
router.use('/reservations', reservationRoutes);

export default router;