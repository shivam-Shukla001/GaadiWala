import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ambulanceService from '../services/ambulanceService';
import { HeartPulse, MapPin, Phone, User, AlertCircle, Loader, Activity, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import LocationMap from '../components/maps/LocationMap';

const Ambulance = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentLocation: '',
    hospitalDestination: '',
    emergencyType: 'Medical Emergency',
    priorityLevel: 'high',
    patientName: user?.name || '',
    patientAge: '',
    contactPhone: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [distance, setDistance] = useState(null);

  const priorityOptions = [
    { id: 'low', label: 'Low (Non-Emergency Transfer)' },
    { id: 'medium', label: 'Medium (Urgent but Stable)' },
    { id: 'high', label: 'High (Emergency)' },
    { id: 'critical', label: 'Critical (Life Threatening)' },
  ];

  const emergencyTypes = [
    'Medical Emergency', 'Accident / Trauma', 'Cardiac Arrest', 'Pregnancy', 'COVID-19', 'Other'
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
      const requestData = {
        currentLocation: formData.currentLocation,
        hospitalDestination: formData.hospitalDestination,
        emergencyType: formData.emergencyType,
        priorityLevel: formData.priorityLevel,
        distance: distance ? parseFloat(distance) : null,
        patientDetails: {
          name: formData.patientName,
          age: formData.patientAge ? parseInt(formData.patientAge, 10) : undefined,
          contactPhone: formData.contactPhone,
        },
      };

      const res = await ambulanceService.createAmbulanceRequest(requestData);
      setSuccess(true);
      setTimeout(() => {
        navigate(`/fare-summary/ambulance/${res._id}`);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit ambulance request');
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
          <div className="inline-flex items-center justify-center p-3 bg-red-100 text-red-600 rounded-2xl mb-4">
            <HeartPulse size={36} />
          </div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">Emergency Ambulance</h1>
          <p className="text-zinc-500">Fast, reliable emergency transport when every second counts.</p>
        </motion.div>

        {success ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-50 text-red-800 p-8 rounded-2xl text-center border border-red-200"
          >
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Activity size={32} />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Ambulance Dispatched!</h3>
            <p className="text-red-700">Stay calm. An ambulance has been assigned and is on the way to your location.</p>
            <p className="text-sm mt-4 text-red-600">Redirecting to status...</p>
          </motion.div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl border border-red-100 overflow-hidden relative">
            {/* Top red accent border */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-red-500"></div>
            
            <div className="p-8">
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-start gap-3">
                  <AlertCircle size={20} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Location Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-zinc-900 border-b border-red-100 pb-2 flex items-center gap-2">
                    <MapPin size={18} className="text-red-500" />
                    Location Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1 text-red-600">Current Location *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-red-400" size={18} />
                        <input
                          type="text"
                          name="currentLocation"
                          required
                          value={formData.currentLocation}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-red-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all bg-red-50/30"
                          placeholder="Your exact location"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Destination Hospital (Optional)</label>
                      <div className="relative">
                        <HeartPulse className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="text"
                          name="hospitalDestination"
                          value={formData.hospitalDestination}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Preferred hospital"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Map Integration */}
                  <div className="w-full h-64 mt-4">
                    <LocationMap 
                      pickupStr={formData.currentLocation} 
                      dropStr={formData.hospitalDestination} 
                      mode="ambulance" 
                      onDistanceCalc={setDistance} 
                    />
                  </div>

                  {distance && formData.hospitalDestination && (
                    <div className="flex items-center gap-2 text-sm font-medium text-red-700 bg-red-50 p-3 rounded-xl border border-red-200 mt-2">
                      <Navigation size={18} />
                      <span>Estimated Distance to Hospital: {distance} km</span>
                    </div>
                  )}
                </div>

                {/* Emergency Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Emergency Type</label>
                    <div className="relative">
                      <select
                        name="emergencyType"
                        value={formData.emergencyType}
                        onChange={handleChange}
                        className="w-full pl-4 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all appearance-none"
                      >
                        {emergencyTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Priority Level</label>
                    <div className="relative">
                      <select
                        name="priorityLevel"
                        value={formData.priorityLevel}
                        onChange={handleChange}
                        className={`w-full pl-4 pr-4 py-2 border rounded-xl focus:ring-2 focus:outline-none transition-all appearance-none font-medium ${
                          formData.priorityLevel === 'critical' ? 'border-red-500 bg-red-50 text-red-700 focus:ring-red-500' :
                          formData.priorityLevel === 'high' ? 'border-orange-500 bg-orange-50 text-orange-700 focus:ring-orange-500' :
                          'border-zinc-300 focus:ring-zinc-900 focus:border-zinc-900'
                        }`}
                      >
                        {priorityOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Patient Details */}
                <div className="space-y-4 pt-4 border-t border-zinc-100">
                  <h3 className="text-lg font-semibold text-zinc-900 border-b border-zinc-100 pb-2">Patient Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Patient Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="text"
                          name="patientName"
                          required
                          value={formData.patientName}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Name"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Age</label>
                      <input
                        type="number"
                        name="patientAge"
                        value={formData.patientAge}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                        placeholder="Age"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Contact Phone *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 text-zinc-400" size={18} />
                        <input
                          type="tel"
                          name="contactPhone"
                          required
                          value={formData.contactPhone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                          placeholder="Phone"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-200 flex justify-center items-center gap-2 text-lg"
                  >
                    {loading ? <Loader className="animate-spin" size={20} /> : <AlertCircle size={20} />}
                    {loading ? 'Requesting Ambulance...' : 'REQUEST EMERGENCY AMBULANCE'}
                  </button>
                  <p className="text-center text-xs text-zinc-500 mt-3">
                    Only use this for real medical emergencies. Misuse may result in penalties.
                  </p>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ambulance;
