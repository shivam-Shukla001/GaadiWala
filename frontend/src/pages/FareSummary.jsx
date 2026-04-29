import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import massBookingService from '../services/massBookingService';
import ambulanceService from '../services/ambulanceService';
import { IndianRupee, MapPin, Loader, ArrowRight, ShieldAlert, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const FareSummary = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (type === 'mass-booking') {
          const res = await massBookingService.getMassBookingById(id);
          setData(res);
        } else if (type === 'ambulance') {
          const res = await ambulanceService.getAmbulanceRequestById(id);
          setData(res);
        } else {
          setError('Invalid booking type');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [type, id]);

  if (loading) return <div className="flex justify-center py-20"><Loader className="animate-spin" size={40} /></div>;
  if (error) return <div className="text-center py-20 font-bold text-red-500">{error}</div>;
  if (!data) return <div className="text-center py-20 font-bold">Data not found</div>;

  const handleProceed = () => {
    navigate(`/payment/${type}/${id}`);
  };

  const isAmbulance = type === 'ambulance';

  // Extract common info safely
  const pickupLoc = isAmbulance ? data.currentLocation : data.pickup;
  const dropLoc = isAmbulance ? (data.hospitalDestination || 'Nearest Hospital') : data.destination;
  const distance = data.distance || 0;
  const estimatedFare = data.estimatedFare || 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl border border-zinc-100 overflow-hidden"
      >
        <div className={`p-6 text-center text-white ${isAmbulance ? 'bg-red-600' : 'bg-zinc-900'}`}>
          <h1 className="text-3xl font-bold mb-2">Fare Summary</h1>
          <p className="opacity-90">Please review your estimated charges before payment</p>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isAmbulance ? 'bg-red-100 text-red-600' : 'bg-zinc-100 text-zinc-900'}`}>
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-sm text-zinc-500 font-medium">Route Distance</p>
              <p className="font-bold text-lg">{distance} km</p>
            </div>
          </div>

          <div className="space-y-4 mb-8 bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
            <h3 className="font-semibold text-zinc-900 border-b pb-2 mb-4">Fare Breakdown</h3>
            
            {isAmbulance ? (
              <>
                <div className="flex justify-between items-center text-zinc-700">
                  <span>Base Emergency Fee</span>
                  <span>₹1000</span>
                </div>
                <div className="flex justify-between items-center text-zinc-700">
                  <span>Distance ({distance} km @ ₹20/km)</span>
                  <span>₹{Math.round(distance * 20)}</span>
                </div>
                {data.priorityLevel !== 'low' && (
                  <div className="flex justify-between items-center text-red-600 font-medium">
                    <span className="flex items-center gap-1"><ShieldAlert size={16}/> Priority Surcharge ({data.priorityLevel})</span>
                    <span>₹{data.priorityLevel === 'critical' ? 3000 : data.priorityLevel === 'high' ? 1500 : 500}</span>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex justify-between items-center text-zinc-700">
                  <span>Base Fare</span>
                  <span>₹500</span>
                </div>
                <div className="flex justify-between items-center text-zinc-700">
                  <span>Distance ({distance} km @ ₹15/km)</span>
                  <span>₹{Math.round(distance * 15)}</span>
                </div>
                <div className="flex justify-between items-center text-zinc-700">
                  <span className="flex items-center gap-1"><Users size={16}/> Passengers ({data.passengersCount} @ ₹50/p)</span>
                  <span>₹{data.passengersCount * 50}</span>
                </div>
                <div className="flex justify-between items-center text-indigo-600 font-medium mt-2 pt-2 border-t border-zinc-200">
                  <span>Vehicle Multiplier ({data.vehicleType})</span>
                  <span>
                    x{data.vehicleType === 'bus' ? 2.0 : data.vehicleType === 'fleet_suv' ? 1.8 : data.vehicleType === 'mini_bus' ? 1.5 : data.vehicleType === 'traveller' ? 1.2 : 1.0}
                  </span>
                </div>
              </>
            )}

            <div className="flex justify-between items-center pt-4 mt-2 border-t border-zinc-300 font-extrabold text-2xl text-zinc-900">
              <span>Total Estimated Fare</span>
              <span className="flex items-center"><IndianRupee size={24}/> {estimatedFare}</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-4 rounded-xl font-semibold border border-zinc-300 text-zinc-700 hover:bg-zinc-50 transition-all w-1/3"
            >
              Cancel
            </button>
            <button
              onClick={handleProceed}
              className={`flex-1 py-4 text-white rounded-xl font-bold transition-all shadow-lg flex justify-center items-center gap-2 ${
                isAmbulance ? 'bg-red-600 hover:bg-red-700 shadow-red-200' : 'bg-zinc-900 hover:bg-zinc-800 shadow-zinc-200'
              }`}
            >
              Proceed to Payment
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FareSummary;
