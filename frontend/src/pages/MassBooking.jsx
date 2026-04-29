import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import massBookingService from '../services/massBookingService';
import { Users, Calendar, MapPin, Phone, User, Truck, Loader, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import LocationMap from '../components/maps/LocationMap';

const MassBooking = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    pickup: '',
    destination: '',
    date: '',
    passengersCount: 1,
    vehicleType: 'traveller',
    contactName: user?.name || '',
    contactPhone: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [distance, setDistance] = useState(null);

  const vehicleOptions = [
    { id: 'traveller', label: 'Traveller (12-20 seats)' },
    { id: 'mini_bus', label: 'Mini Bus (20-30 seats)' },
    { id: 'bus', label: 'Bus (30-50 seats)' },
    { id: 'van', label: 'Van (7-12 seats)' },
    { id: 'fleet_suv', label: 'Fleet of SUVs (Multiple)' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const bookingData = {
        pickup: formData.pickup,
        destination: formData.destination,
        date: formData.date,
        passengersCount: parseInt(formData.passengersCount, 10),
        vehicleType: formData.vehicleType,
        distance: distance ? parseFloat(distance) : null,
        contactDetails: {
          name: formData.contactName,
          phone: formData.contactPhone,
        },
      };

      const res = await massBookingService.createMassBooking(bookingData);
      setSuccess(true);
      setTimeout(() => {
        navigate(`/fare-summary/mass-booking/${res._id}`);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit mass booking request');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">Group & Mass Booking</h1>
          <p className="text-zinc-500">Plan your group travels, corporate events, or family trips with our premium fleet.</p>
        </motion.div>

        {success ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-50 text-green-800 p-8 rounded-2xl text-center border border-green-200"
          >
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Request Submitted!</h3>
            <p className="text-green-700">Your mass booking request has been received. Our team will contact you shortly.</p>
            <p className="text-sm mt-4 text-green-600">Redirecting to your dashboard...</p>
          </motion.div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl border border-zinc-100 overflow-hidden">
            <div className="p-8">
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Route Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-zinc-900 border-b pb-2">Journey Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Pickup Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="text"
                          name="pickup"
                          required
                          value={formData.pickup}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Enter pickup city or address"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Destination</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="text"
                          name="destination"
                          required
                          value={formData.destination}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Enter destination city or address"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Map Integration */}
                  <div className="w-full h-64 mt-4">
                    <LocationMap 
                      pickupStr={formData.pickup} 
                      dropStr={formData.destination} 
                      mode="mass-booking" 
                      onDistanceCalc={setDistance} 
                    />
                  </div>

                  {distance && (
                    <div className="flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 p-3 rounded-xl border border-green-200 mt-2">
                      <Navigation size={18} />
                      <span>Estimated Route Distance: {distance} km</span>
                    </div>
                  )}
                </div>

                {/* Date & Passengers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Travel Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 text-zinc-400" size={18} />
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Number of Passengers</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 text-zinc-400" size={18} />
                      <input
                        type="number"
                        name="passengersCount"
                        min="1"
                        required
                        value={formData.passengersCount}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                        placeholder="E.g. 15"
                      />
                    </div>
                  </div>
                </div>

                {/* Vehicle Selection */}
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Preferred Vehicle Type</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {vehicleOptions.map((option) => (
                      <div
                        key={option.id}
                        onClick={() => setFormData((prev) => ({ ...prev, vehicleType: option.id }))}
                        className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center text-center transition-all ${
                          formData.vehicleType === option.id 
                            ? 'border-zinc-900 bg-zinc-900 text-white shadow-md' 
                            : 'border-zinc-200 hover:border-zinc-400 text-zinc-700 bg-white'
                        }`}
                      >
                        <Truck size={24} className={`mb-2 ${formData.vehicleType === option.id ? 'text-white' : 'text-zinc-500'}`} />
                        <span className="text-sm font-medium">{option.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Details */}
                <div className="space-y-4 pt-4 border-t">
                  <h3 className="text-lg font-semibold text-zinc-900 border-b pb-2">Contact Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Contact Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="text"
                          name="contactName"
                          required
                          value={formData.contactName}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Full Name"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="tel"
                          name="contactPhone"
                          required
                          value={formData.contactPhone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Phone Number"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-200 flex justify-center items-center gap-2"
                  >
                    {loading ? <Loader className="animate-spin" size={20} /> : null}
                    {loading ? 'Submitting Request...' : 'Submit Mass Booking Request'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MassBooking;
