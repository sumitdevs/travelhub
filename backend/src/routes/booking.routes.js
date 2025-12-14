// backend/src/routes/booking.routes.js
import express from 'express';
import {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBookingStatus
} from '../controllers/booking.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { bookingSchema, bookingStatusSchema } from '../utils/validation.schemas.js';

const router = express.Router();

router.use(protect);

// User routes
router.post('/', validate(bookingSchema), createBooking);
router.get('/me', getUserBookings);

// Admin routes
router.get('/', authorize('ADMIN'), getAllBookings);
router.put('/:id/status', authorize('ADMIN'), validate(bookingStatusSchema), updateBookingStatus);

export default router;