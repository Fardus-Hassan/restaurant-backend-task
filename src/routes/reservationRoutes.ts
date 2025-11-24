import { Router, Request, Response } from 'express';
import Reservation from '../models/Reservation';
import catchAsync from '../utils/catchAsync';

const router = Router();

// Create reservation
router.post('/', catchAsync(async (req: Request, res: Response) => {
  const reservation = await Reservation.create(req.body);
  res.status(201).json({ success: true, data: reservation });
}));

// Get all reservations
router.get('/', catchAsync(async (req: Request, res: Response) => {
  const reservations = await Reservation.find().sort('-createdAt');
  res.status(200).json({ success: true, count: reservations.length, data: reservations });
}));

export default router;