import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import bookingService from '../services/bookingService';
import { MapPin, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const queryParams = new URLSearchParams(location.search);
  const pickup = queryParams.get('pickup');
  const dropoff = queryParams.get('dropoff');
  const date = queryParams.get('date');

  const [estimate, setEstimate] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchDetails = async () => {
      try {
        setLoading(true);
        // Get vehicle details
        const vehicleRes = await api.get(`/vehicles/${id}`);
        setVehicle(vehicleRes.data?.data || null);

        // Get estimate
        const estimateRes = await bookingService.getEstimate({
          vehicle_id: id,
          pickup_location: pickup,
          dropoff_location: dropoff
        });
        
        setEstimate(estimateRes.data?.data || null);
      } catch (err) {
        setError('Failed to load checkout details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id, pickup, dropoff, user, navigate]);

  const handleConfirmBooking = async () => {
    try {
      setBookingLoading(true);
      await bookingService.createBooking({
        vehicle_id: id,
        pickup_location: pickup,
        dropoff_location: dropoff
      });
      
      navigate('/my-rides', { state: { message: 'Booking confirmed successfully!' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20 font-bold text-xl">Loading checkout details...</div>;
  if (error) return <div className="text-center py-20 font-bold text-xl text-red-500">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Review & Confirm</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Trip Details */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Trip Details</h3>
            
            <div className="relative pl-8 space-y-8">
              <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-zinc-200"></div>
              
              <div className="relative">
                <div className="absolute -left-[37px] top-1 bg-green-500 w-4 h-4 rounded-full border-4 border-white shadow-sm"></div>
                <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider mb-1">Pickup</p>
                <p className="font-semibold text-lg">{pickup}</p>
                <p className="text-zinc-500 text-sm mt-1">{new Date(date).toLocaleString()}</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[37px] top-1 bg-red-500 w-4 h-4 rounded-full border-4 border-white shadow-sm"></div>
                <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider mb-1">Dropoff</p>
                <p className="font-semibold text-lg">{dropoff}</p>
              </div>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Vehicle Details</h3>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-zinc-100 rounded-xl flex items-center justify-center font-bold text-xl text-zinc-400">
                {vehicle?.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xl font-extrabold">{vehicle?.name}</h4>
                <p className="text-zinc-500 font-semibold">{vehicle?.brand} • {vehicle?.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Fare Summary */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 text-white p-6 rounded-2xl shadow-xl sticky top-28">
            <h3 className="text-xl font-bold mb-6">Fare Breakdown</h3>
            
            <div className="space-y-4 mb-6 text-sm font-medium text-zinc-400">
              <div className="flex justify-between">
                <span>Base Fare</span>
                <span className="text-white">₹{estimate?.base_fare}</span>
              </div>
              <div className="flex justify-between">
                <span>Distance ({estimate?.distance})</span>
                <span className="text-white">₹{estimate?.estimated_fare - estimate?.base_fare}</span>
              </div>
              <div className="border-t border-zinc-700 pt-4 flex justify-between items-center">
                <span className="text-lg text-white font-bold">Total Amount</span>
                <span className="text-3xl font-extrabold text-white">₹{estimate?.estimated_fare}</span>
              </div>
            </div>

            <div className="bg-zinc-800 p-4 rounded-xl mb-6 flex items-start gap-3">
              <ShieldCheck className="text-green-400 flex-shrink-0" size={24} />
              <p className="text-sm font-medium text-zinc-300">
                Safe and secure ride guaranteed. Payment to be made to the driver.
              </p>
            </div>

            <button
              onClick={handleConfirmBooking}
              disabled={bookingLoading}
              className="w-full bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {bookingLoading ? 'Processing...' : 'Confirm Booking'}
              {!bookingLoading && <ArrowRight size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
