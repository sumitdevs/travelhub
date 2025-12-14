// frontend/src/pages/admin/ManagePlaces.tsx
import { useState, useEffect } from 'react';
import { placesApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function ManagePlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPlace, setEditingPlace] = useState<any>(null);
  const { showToast } = useToast();

  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      const response = await placesApi.getAll();
      setPlaces(response.data.places);
    } catch (error) {
      showToast('Failed to load places', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingPlace(null);
    reset({
      title: '',
      description: '',
      location: '',
      price: '',
      duration: '',
      maxGroupSize: '',
      category: 'adventure',
      featured: false
    });
    setShowModal(true);
  };

  const handleEdit = (place: any) => {
    setEditingPlace(place);
    Object.keys(place).forEach(key => {
      setValue(key, place[key]);
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this place?')) return;

    try {
      await placesApi.delete(id);
      showToast('Place deleted successfully', 'success');
      fetchPlaces();
    } catch (error) {
      showToast('Failed to delete place', 'error');
    }
  };

  const onSubmit = async (data: any) => {
    try {
      const placeData = {
        ...data,
        price: Number(data.price),
        duration: Number(data.duration),
        maxGroupSize: Number(data.maxGroupSize),
        images: data.images ? data.images.split(',').map((url: string) => url.trim()) : []
      };

      if (editingPlace) {
        await placesApi.update(editingPlace._id, placeData);
        showToast('Place updated successfully', 'success');
      } else {
        await placesApi.create(placeData);
        showToast('Place created successfully', 'success');
      }

      setShowModal(false);
      fetchPlaces();
    } catch (error: any) {
      showToast(error.message || 'Operation failed', 'error');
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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Manage Places</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCreate}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
        >
          <Plus size={20} />
          Add New Place
        </motion.button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {places.map((place: any) => (
          <motion.div
            key={place._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <div className="md:flex">
              <div className="md:w-1/4">
                <img
                  src={place.images?.[0] || 'https://via.placeholder.com/300x200'}
                  alt={place.title}
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              <div className="p-6 md:w-3/4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{place.title}</h3>
                    <p className="text-gray-600 mb-4">{place.location}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(place)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(place._id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Price:</span>
                    <span className="ml-2 font-semibold">${place.price}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <span className="ml-2 font-semibold">{place.duration} days</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Max Group:</span>
                    <span className="ml-2 font-semibold">{place.maxGroupSize}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Category:</span>
                    <span className="ml-2 font-semibold">{place.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full my-8"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">
                  {editingPlace ? 'Edit Place' : 'Add New Place'}
                </h3>
                <button onClick={() => setShowModal(false)}>
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    {...register('title')}
                    placeholder="Title"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    {...register('location')}
                    placeholder="Location"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    {...register('price')}
                    type="number"
                    placeholder="Price"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    {...register('duration')}
                    type="number"
                    placeholder="Duration (days)"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    {...register('maxGroupSize')}
                    type="number"
                    placeholder="Max Group Size"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <select
                    {...register('category')}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="adventure">Adventure</option>
                    <option value="beach">Beach</option>
                    <option value="mountain">Mountain</option>
                    <option value="city">City</option>
                    <option value="cultural">Cultural</option>
                    <option value="wildlife">Wildlife</option>
                  </select>
                </div>

                <textarea
                  {...register('description')}
                  placeholder="Description"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />

                <input
                  {...register('images')}
                  placeholder="Image URLs (comma separated)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />

                <label className="flex items-center gap-2">
                  <input
                    {...register('featured')}
                    type="checkbox"
                    className="w-5 h-5"
                  />
                  <span>Featured Place</span>
                </label>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    {editingPlace ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}