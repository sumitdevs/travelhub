// frontend/src/pages/user/PlaceDetail.tsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { placesApi, bookingsApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Users, Star, Calendar } from 'lucide-react';

export default function PlaceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [place, setPlace] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    bookingDate: '',
    travelers: 1,
    notes: ''
  });

  useEffect(() => {
    fetchPlace();
  }, [id]);

  const fetchPlace = async () => {
    try {
      const response = await placesApi.getById(id!);
      setPlace(response.data.place);
    } catch (error) {
      showToast('Failed to load place details', 'error');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!isAuthenticated) {
      showToast('Please login to book', 'error');
      navigate('/login');
      return;
    }

    try {
      await bookingsApi.create({
        placeId: id,
        ...bookingData
      });
      showToast('Booking created successfully!', 'success');
      setShowBookingModal(false);
      navigate('/bookings');
    } catch (error: any) {
      showToast(error.message || 'Booking failed', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!place) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden"
      >
        <img
          src={place.images?.[0] || 'https://via.placeholder.com/1200x400'}
          alt={place.title}
          className="w-full h-96 object-cover"
        />

        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-3">{place.title}</h1>
              <div className="flex items-center text-gray-600">
                <MapPin size={20} className="mr-2" />
                <span className="text-lg">{place.location}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-blue-600">${place.price}</div>
              <div className="text-gray-500">per person</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center bg-blue-50 p-4 rounded-lg">
              <Clock size={24} className="text-blue-600 mr-3" />
              <div>
                <div className="text-sm text-gray-600">Duration</div>
                <div className="font-semibold">{place.duration} days</div>
              </div>
            </div>
            <div className="flex items-center bg-blue-50 p-4 rounded-lg">
              <Users size={24} className="text-blue-600 mr-3" />
              <div>
                <div className="text-sm text-gray-600">Max Group Size</div>
                <div className="font-semibold">{place.maxGroupSize} people</div>
              </div>
            </div>
            <div className="flex items-center bg-blue-50 p-4 rounded-lg">
              <Star size={24} className="text-yellow-500 mr-3" />
              <div>
                <div className="text-sm text-gray-600">Rating</div>
                <div className="font-semibold">{place.rating || 0} ({place.reviews || 0} reviews)</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-600 leading-relaxed">{place.description}</p>
          </div>

          {place.amenities?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {place.amenities.map((amenity: string, index: number) => (
                  <span
                    key={index}
                    className="bg-gray-100 px-4 py-2 rounded-full text-gray-700"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowBookingModal(true)}
            className="w-full md:w-auto bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <Calendar size={20} />
            Book Now
          </motion.button>
        </div>
      </motion.div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowBookingModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
            >
              <h3 className="text-2xl font-bold mb-6">Book Your Trip</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={bookingData.bookingDate}
                    onChange={(e) => setBookingData({ ...bookingData, bookingDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Travelers
                  </label>
                  <input
                    type="number"
                    value={bookingData.travelers}
                    onChange={(e) => setBookingData({ ...bookingData, travelers: parseInt(e.target.value) })}
                    min="1"
                    max={place.maxGroupSize}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={bookingData.notes}
                    onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Any special requests?"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span>Price per person:</span>
                    <span className="font-semibold">${place.price}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Travelers:</span>
                    <span className="font-semibold">{bookingData.travelers}</span>
                  </div>
                  <div className="border-t border-blue-200 pt-2 mt-2">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-blue-600">${place.price * bookingData.travelers}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBooking}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}