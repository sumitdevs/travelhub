import mongoose from 'mongoose';

const placeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: 3,
    maxlength: 100
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: 10,
    maxlength: 2000
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: 1
  },
  maxGroupSize: {
    type: Number,
    required: [true, 'Max group size is required'],
    min: 1
  },
  images: [{
    type: String
  }],
  featured: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    enum: ['adventure', 'beach', 'mountain', 'city', 'cultural', 'wildlife'],
    default: 'adventure'
  },
  amenities: [String],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for better query performance
placeSchema.index({ location: 1, price: 1 });
placeSchema.index({ featured: -1, rating: -1 });
placeSchema.index({ category: 1 });

export default mongoose.model('Place', placeSchema);