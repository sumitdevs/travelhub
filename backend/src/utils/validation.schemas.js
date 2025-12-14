// backend/src/utils/validation.schemas.js
import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().optional()
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required')
});

export const placeSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10).max(2000),
  location: z.string().min(2),
  price: z.number().positive(),
  duration: z.number().positive(),
  maxGroupSize: z.number().positive(),
  images: z.array(z.string().url()).optional(),
  featured: z.boolean().optional(),
  category: z.enum(['adventure', 'beach', 'mountain', 'city', 'cultural', 'wildlife']).optional(),
  amenities: z.array(z.string()).optional()
});

export const bookingSchema = z.object({
  placeId: z.string().min(1, 'Place ID is required'),
  bookingDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Invalid date format'
  }),
  travelers: z.number().positive().int(),
  notes: z.string().max(500).optional()
});

export const bookingStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled'])
});