
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.model.js';
import Place from '../models/Place.model.js';
import Booking from '../models/Booking.model.js';

dotenv.config();

const samplePlaces = [
  {
    title: 'Majestic Maldives Paradise',
    description: 'Experience the breathtaking beauty of crystal-clear waters, pristine white beaches, and luxurious overwater villas. Perfect for couples seeking romance or families wanting adventure.',
    location: 'Maldives',
    price: 2500,
    duration: 7,
    maxGroupSize: 10,
    images: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800'
    ],
    featured: true,
    rating: 4.8,
    reviews: 156,
    category: 'beach',
    amenities: ['5-Star Resort', 'Water Sports', 'Spa', 'Diving']
  },
  {
    title: 'Swiss Alps Adventure',
    description: 'Embark on an unforgettable journey through the Swiss Alps. Enjoy skiing, hiking, and breathtaking mountain views in one of the most scenic locations in the world.',
    location: 'Switzerland',
    price: 3200,
    duration: 10,
    maxGroupSize: 8,
    images: [
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800'
    ],
    featured: true,
    rating: 4.9,
    reviews: 203,
    category: 'mountain',
    amenities: ['Ski Resort', 'Mountain Guide', 'Luxury Lodge', 'Equipment Rental']
  },
  {
    title: 'Tokyo Cultural Experience',
    description: 'Immerse yourself in Japanese culture with visits to ancient temples, modern tech districts, traditional tea ceremonies, and world-class cuisine.',
    location: 'Tokyo, Japan',
    price: 1800,
    duration: 6,
    maxGroupSize: 15,
    images: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800'
    ],
    featured: false,
    rating: 4.7,
    reviews: 189,
    category: 'cultural',
    amenities: ['Local Guide', 'Traditional Dinner', 'Temple Access', 'City Tour']
  },
  {
    title: 'African Safari Adventure',
    description: 'Witness the majestic wildlife of Africa in their natural habitat. Experience the Big Five and sleep under the stars in luxury tented camps.',
    location: 'Serengeti, Tanzania',
    price: 4500,
    duration: 12,
    maxGroupSize: 6,
    images: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800'
    ],
    featured: true,
    rating: 5.0,
    reviews: 98,
    category: 'wildlife',
    amenities: ['Game Drives', 'Expert Ranger', 'Luxury Camp', 'Photography Tours']
  },
  {
    title: 'Bali Spiritual Retreat',
    description: 'Find your inner peace in Bali with yoga sessions, meditation, traditional healing, and visits to sacred temples surrounded by lush rice terraces.',
    location: 'Ubud, Bali',
    price: 1200,
    duration: 5,
    maxGroupSize: 12,
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800'
    ],
    featured: false,
    rating: 4.6,
    reviews: 145,
    category: 'cultural',
    amenities: ['Yoga Classes', 'Spa Treatments', 'Meditation', 'Organic Meals']
  },
  {
    title: 'New York City Explorer',
    description: 'Experience the city that never sleeps. Visit iconic landmarks, world-class museums, Broadway shows, and enjoy diverse culinary experiences.',
    location: 'New York, USA',
    price: 2200,
    duration: 5,
    maxGroupSize: 20,
    images: [
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800'
    ],
    featured: false,
    rating: 4.5,
    reviews: 312,
    category: 'city',
    amenities: ['Museum Passes', 'Broadway Tickets', 'City Guide', 'Food Tours']
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Place.deleteMany({});
    await Booking.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@travelhub.com',
      password: 'admin123',
      role: 'ADMIN',
      phone: '+1234567890'
    });
    console.log('👤 Created admin user');

    // Create regular user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'password123',
      role: 'USER',
      phone: '+0987654321'
    });
    console.log('👤 Created regular user');

    // Create places
    const places = await Place.insertMany(samplePlaces);
    console.log(`Created ${places.length} tourist places`);

    // Create sample bookings
    const sampleBookings = [
      {
        user: user._id,
        place: places[0]._id,
        bookingDate: new Date('2024-12-25'),
        travelers: 2,
        totalPrice: places[0].price * 2,
        status: 'confirmed',
        notes: 'Honeymoon trip, prefer ocean view'
      },
      {
        user: user._id,
        place: places[1]._id,
        bookingDate: new Date('2025-01-15'),
        travelers: 4,
        totalPrice: places[1].price * 4,
        status: 'pending',
        notes: 'Family vacation with kids'
      }
    ];

    await Booking.insertMany(sampleBookings);
    console.log('📅 Created sample bookings');

    console.log('\nDatabase seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin: admin@travelhub.com / admin123');
    console.log('User: user@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();