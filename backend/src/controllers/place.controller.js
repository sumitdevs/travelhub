// backend/src/controllers/place.controller.js
import Place from '../models/Place.model.js';

export const createPlace = async (req, res, next) => {
  try {
    const place = await Place.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Place created successfully',
      data: { place }
    });
  } catch (error) {
    next(error);
  }
};

export const getAllPlaces = async (req, res, next) => {
  try {
    const { location, category, minPrice, maxPrice, featured } = req.query;
    
    const filter = { isActive: true };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (featured) filter.featured = featured === 'true';

    const places = await Place.find(filter).sort({ featured: -1, rating: -1 });
    
    res.json({
      success: true,
      count: places.length,
      data: { places }
    });
  } catch (error) {
    next(error);
  }
};

export const getPlaceById = async (req, res, next) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({
        success: false,
        message: 'Place not found'
      });
    }
    res.json({
      success: true,
      data: { place }
    });
  } catch (error) {
    next(error);
  }
};

export const updatePlace = async (req, res, next) => {
  try {
    const place = await Place.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!place) {
      return res.status(404).json({
        success: false,
        message: 'Place not found'
      });
    }
    res.json({
      success: true,
      message: 'Place updated successfully',
      data: { place }
    });
  } catch (error) {
    next(error);
  }
};

export const deletePlace = async (req, res, next) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) {
      return res.status(404).json({
        success: false,
        message: 'Place not found'
      });
    }
    res.json({
      success: true,
      message: 'Place deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};