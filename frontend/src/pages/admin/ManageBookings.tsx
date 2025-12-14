// frontend/src/pages/admin/ManageBookings.tsx
import { useState, useEffect } from 'react';
import { bookingsApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, DollarSign, User } from 'lucide-react';

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { showToast } = useToast();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingsApi.getAllBookings();
      setBookings(response.data.bookings);
    } catch (error) {
      showToast('Failed to load bookings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      await bookingsApi.updateStatus(bookingId, status);
      showToast('Booking status updated', 'success');
      fetchBookings();
    } catch (error) {
      showToast('Failed to update status', 'error');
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

  const filteredBookings = bookings.filter((booking: any) => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Bookings</h1>

        {/* Filter Tabs */}
        <div className="bg-white rounded-xl shadow-md p-2 mb-8 flex gap-2">
          {['all', 'pending', 'confirmed', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status !== 'all' && (
                <span className="ml-2">
                  ({bookings.filter((b: any) => b.status === status).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-500 text-xl">No bookings found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking: any) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <div className="md:flex">
                  <div className="md:w-1/4">
                    <img
                      src={booking.place?.images?.[0] || 'https://via.placeholder.com/400x300'}
                      alt={booking.place?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-3/4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-1">
                          {booking.place?.title}
                        </h3>
                        <div className="flex items-center text-gray-600">
                          <User size={16} className="mr-2" />
                          <span className="font-medium">{booking.user?.name}</span>
                          <span className="ml-2 text-sm">({booking.user?.email})</span>
                        </div>
                      </div>
                      <span className={`px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                        {booking.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center text-gray-600">
                        <MapPin size={18} className="mr-2 text-blue-600" />
                        <div>
                          <div className="text-xs text-gray-500">Location</div>
                          <span className="font-medium">{booking.place?.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar size={18} className="mr-2 text-blue-600" />
                        <div>
                          <div className="text-xs text-gray-500">Travel Date</div>
                          <span className="font-medium">
                            {new Date(booking.bookingDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users size={18} className="mr-2 text-blue-600" />
                        <div>
                          <div className="text-xs text-gray-500">Travelers</div>
                          <span className="font-medium">{booking.travelers} people</span>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <DollarSign size={18} className="mr-2 text-blue-600" />
                        <div>
                          <div className="text-xs text-gray-500">Total Price</div>
                          <span className="font-medium">${booking.totalPrice}</span>
                        </div>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="bg-blue-50 p-4 rounded-lg mb-4">
                        <p className="text-sm text-gray-700">
                          <span className="font-semibold">Customer Notes:</span> {booking.notes}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        Booked on {new Date(booking.createdAt).toLocaleDateString()} at{' '}
                        {new Date(booking.createdAt).toLocaleTimeString()}
                      </div>

                      {booking.status !== 'cancelled' && (
                        <div className="flex gap-2">
                          {booking.status !== 'confirmed' && (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => updateBookingStatus(booking._id, 'confirmed')}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium"
                            >
                              Confirm
                            </motion.button>
                          )}
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateBookingStatus(booking._id, 'cancelled')}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
                          >
                            Cancel
                          </motion.button>
                        </div>
                      )}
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