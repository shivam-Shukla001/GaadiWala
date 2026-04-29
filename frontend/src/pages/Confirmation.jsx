import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import massBookingService from '../services/massBookingService';
import ambulanceService from '../services/ambulanceService';
import { CheckCircle, Download, LayoutDashboard, MapPin, Loader, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const Confirmation = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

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
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [type, id]);

  if (loading) return <div className="flex justify-center py-20"><Loader className="animate-spin" size={40} /></div>;
  if (!data) return <div className="text-center py-20 font-bold">Booking not found</div>;

  const isAmbulance = type === 'ambulance';
  const pickupLoc = isAmbulance ? data.currentLocation : data.pickup;
  const dropLoc = isAmbulance ? (data.hospitalDestination || 'Nearest Hospital') : data.destination;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-xl border border-green-100 overflow-hidden text-center p-10"
      >
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} />
        </div>
        
        <h1 className="text-3xl font-extrabold text-zinc-900 mb-2">Booking Confirmed!</h1>
        <p className="text-zinc-500 mb-8">
          Your payment of <span className="font-bold text-zinc-900">₹{data.estimatedFare}</span> was successful.
        </p>

        <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100 text-left mb-8 space-y-4">
          <div className="flex justify-between border-b pb-2">
            <span className="text-zinc-500 font-medium">Booking ID</span>
            <span className="font-bold uppercase">{data._id.substring(0, 8)}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-zinc-500 font-medium">Date & Time</span>
            <span className="font-bold">{new Date(data.createdAt).toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-zinc-500 font-medium">Payment Method</span>
            <span className="font-bold">{data.paymentMethod || 'Paid'}</span>
          </div>
          
          <div className="pt-2">
            <span className="text-zinc-500 font-medium mb-2 block">Route Summary</span>
            <div className="relative pl-6 space-y-3">
              <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-zinc-300"></div>
              <div className="relative">
                <div className="absolute -left-[22px] top-1 bg-green-500 w-3 h-3 rounded-full border-2 border-white"></div>
                <p className="text-sm font-semibold">{pickupLoc}</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[22px] top-1 bg-red-500 w-3 h-3 rounded-full border-2 border-white"></div>
                <p className="text-sm font-semibold">{dropLoc}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to={`/receipt/${type}/${id}`}
            className="px-6 py-3 rounded-xl font-bold bg-white border-2 border-zinc-900 text-zinc-900 hover:bg-zinc-50 transition-all flex items-center justify-center gap-2"
          >
            <FileText size={18} />
            View Receipt
          </Link>
          <Link 
            to="/my-rides"
            className="px-6 py-3 rounded-xl font-bold bg-zinc-900 text-white hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
          >
            <LayoutDashboard size={18} />
            Go to Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Confirmation;
