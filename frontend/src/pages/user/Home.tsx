// frontend/src/pages/user/Home.tsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { placesApi } from '../../services/api';
import { motion } from 'framer-motion';
import { MapPin, Clock, Users, Star, Search } from 'lucide-react';

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      setLoading(true);
      const response = await placesApi.getAll(filters);
      setPlaces(response.data.places);
    } catch (error) {
      console.error('Error fetching places:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchPlaces();
  };

  return (
    <div>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Discover Your Next Adventure
          </motion.h1>
          <p className="text-xl mb-8">
            Explore amazing destinations around the world
          </p>
        </div>
      </motion.section>

      {/* Search & Filter Section */}
      <section className="bg-white shadow-md -mt-8 mx-4 md:mx-auto max-w-6xl rounded-xl p-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            <option value="adventure">Adventure</option>
            <option value="beach">Beach</option>
            <option value="mountain">Mountain</option>
            <option value="city">City</option>
            <option value="cultural">Cultural</option>
            <option value="wildlife">Wildlife</option>
          </select>
          <input
            type="number"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <Search size={20} />
            Search
          </motion.button>
        </div>
      </section>

      {/* Places Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-200 h-96 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : places.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">No places found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {places.map((place: any) => (
              <PlaceCard key={place._id} place={place} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function PlaceCard({ place }: { place: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
    >
      <Link to={`/places/${place._id}`}>
        <div className="relative h-48">
          <img
            src={place.images?.[0] || 'https://via.placeholder.com/400x300'}
            alt={place.title}
            className="w-full h-full object-cover"
          />
          {place.featured && (
            <span className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </span>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{place.title}</h3>
          <div className="flex items-center text-gray-600 mb-2">
            <MapPin size={16} className="mr-1" />
            <span className="text-sm">{place.location}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <div className="flex items-center">
              <Clock size={16} className="mr-1" />
              <span>{place.duration} days</span>
            </div>
            <div className="flex items-center">
              <Users size={16} className="mr-1" />
              <span>Max {place.maxGroupSize}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Star size={16} className="text-yellow-500 mr-1" />
              <span className="font-semibold">{place.rating || 0}</span>
              <span className="text-gray-500 text-sm ml-1">({place.reviews || 0})</span>
            </div>
            <span className="text-2xl font-bold text-blue-600">${place.price}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}