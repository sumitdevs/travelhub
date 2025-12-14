// frontend/src/pages/user/MyBookings.tsx
import { useState, useEffect } from 'react';
import { bookingsApi } from '../../services/api';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingsApi.getUserBookings();
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-500 text-xl">No bookings yet</p>
            <p className="text-gray-400 mt-2">Start exploring amazing destinations!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking: any) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={booking.place?.images?.[0] || 'https://via.placeholder.com/400x300'}
                      alt={booking.place?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">
                        {booking.place?.title}
                      </h3>
                      <span className={`px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                        {booking.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-gray-600">
                        <MapPin size={18} className="mr-2" />
                        <span>{booking.place?.location}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar size={18} className="mr-2" />
                        <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users size={18} className="mr-2" />
                        <span>{booking.travelers} travelers</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <DollarSign size={18} className="mr-2" />
                        <span className="font-semibold">${booking.totalPrice}</span>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="bg-gray-50 p-4 rounded-lg mt-4">
                        <p className="text-sm text-gray-700">
                          <span className="font-semibold">Notes:</span> {booking.notes}
                        </p>
                      </div>
                    )}

                    <div className="text-sm text-gray-500 mt-4">
                      Booked on {new Date(booking.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}