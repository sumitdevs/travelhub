// backend/src/controllers/booking.controller.js
import Booking from '../models/Booking.model.js';
import Place from '../models/Place.model.js';

export const createBooking = async (req, res, next) => {
  try {
    const { placeId, bookingDate, travelers, notes } = req.body;

    const place = await Place.findById(placeId);
    if (!place) {
      return res.status(404).json({
        success: false,
        message: 'Place not found'
      });
    }

    if (travelers > place.maxGroupSize) {
      return res.status(400).json({
        success: false,
        message: `Maximum group size is ${place.maxGroupSize}`
      });
    }

    const totalPrice = place.price * travelers;

    const booking = await Booking.create({
      user: req.user._id,
      place: placeId,
      bookingDate,
      travelers,
      totalPrice,
      notes
    });

    await booking.populate(['place', 'user']);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: { booking }
    });
  } catch (error) {
    next(error);
  }
};

export const getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('place')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: { bookings }
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate(['place', 'user'])
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: { bookings }
    });
  } catch (error) {
    next(error);
  }
};

export const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate(['place', 'user']);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking status updated',
      data: { booking }
    });
  } catch (error) {
    next(error);
  }
};