// backend/src/routes/place.routes.js
import express from 'express';
import {
  createPlace,
  getAllPlaces,
  getPlaceById,
  updatePlace,
  deletePlace
} from '../controllers/place.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { placeSchema } from '../utils/validation.schemas.js';

const router = express.Router();

router.get('/', getAllPlaces);
router.get('/:id', getPlaceById);

// Admin only routes
router.use(protect, authorize('ADMIN'));

router.post('/', validate(placeSchema), createPlace);
router.put('/:id', updatePlace);
router.delete('/:id', deletePlace);

export default router;