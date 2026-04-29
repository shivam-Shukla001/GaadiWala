import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { MapPin, ArrowRight, User, Settings2, Zap, CheckCircle2, ChevronRight } from 'lucide-react';

const SelectVehicle = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  const pickup = queryParams.get('pickup');
  const dropoff = queryParams.get('dropoff');
  const date = queryParams.get('date');
  const category = queryParams.get('category');

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        let url = `/vehicles?is_available=true`;
        if (category) url += `&category=${category}`;
        
        const res = await api.get(url);
        setVehicles(res.data?.data || []);
        setError(null);
      } catch (err) {
        setError('Failed to load vehicles');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, [category]);

  const handleSelect = (vehicleId) => {
    navigate(`/checkout/${vehicleId}?pickup=${encodeURIComponent(pickup)}&dropoff=${encodeURIComponent(dropoff)}&date=${encodeURIComponent(date)}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="w-16 h-16 border-4 border-zinc-200 border-t-black rounded-full animate-spin"></div>
      <p className="font-bold text-xl text-zinc-500 animate-pulse">Scanning the fleet for you...</p>
    </div>
  );

  if (error) return (
    <div className="text-center py-20">
      <p className="font-bold text-2xl text-red-500 mb-2">Oops!</p>
      <p className="text-zinc-600 font-medium">{error}</p>
    </div>
  );

  return (
    <div className="bg-zinc-50 min-h-screen">
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6">
        
        {/* Journey Summary Header */}
        <div className="bg-black text-white p-8 rounded-[2rem] mb-10 shadow-xl shadow-black/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl font-extrabold mb-3 flex items-center gap-3">
              <span className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-xl border border-zinc-700/50">
                <MapPin size={18} className="text-emerald-400" /> 
                <span className="truncate max-w-[150px] sm:max-w-xs">{pickup}</span>
              </span>
              <ArrowRight size={20} className="text-zinc-500 flex-shrink-0" /> 
              <span className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-xl border border-zinc-700/50">
                <MapPin size={18} className="text-rose-400" /> 
                <span className="truncate max-w-[150px] sm:max-w-xs">{dropoff}</span>
              </span>
            </h2>
            <p className="text-zinc-400 font-medium ml-1 flex items-center gap-2">
              <Zap size={16} className="text-yellow-500" />
              Scheduled for: <span className="text-zinc-200 font-bold">{new Date(date).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
            </p>
          </div>
          <button 
            onClick={() => navigate('/search')}
            className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-colors shadow-lg relative z-10"
          >
            Modify Search
          </button>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl font-black tracking-tight text-zinc-900">Available Vehicles</h3>
          <span className="bg-black text-white text-sm font-bold px-3 py-1 rounded-full shadow-sm">{vehicles.length} found</span>
        </div>

        {vehicles.length === 0 ? (
          <div className="bg-white p-16 rounded-[2rem] border border-zinc-200 text-center shadow-sm">
            <div className="w-24 h-24 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CarFront size={40} className="text-zinc-400" />
            </div>
            <p className="text-2xl font-black text-zinc-800 mb-2">No vehicles found</p>
            <p className="text-zinc-500 font-medium">We couldn't find any vehicles for this category right now. Try modifying your search.</p>
          </div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {vehicles.map((vehicle) => (
              <motion.div 
                key={vehicle._id} 
                variants={itemVariants}
                className="bg-white rounded-[2rem] border border-zinc-200 overflow-hidden hover:shadow-2xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 group flex flex-col md:flex-row"
              >
                {/* Vehicle Image */}
                <div className="w-full md:w-80 h-56 md:h-auto bg-zinc-100 relative overflow-hidden shrink-0">
                  <img 
                    src={vehicle.image || 'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1936&auto=format&fit=crop'} 
                    alt={vehicle.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    {vehicle.category}
                  </div>
                </div>

                {/* Vehicle Details */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-2xl font-black text-zinc-900 tracking-tight">{vehicle.name}</h4>
                        <p className="text-zinc-500 font-bold mb-4">{vehicle.year} • {vehicle.condition}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mb-1">Est. Fare (10km)</p>
                        <p className="text-3xl font-black text-zinc-900 tracking-tighter">
                          ₹{vehicle.base_fare + (10 * vehicle.per_km_rate)}
                        </p>
                      </div>
                    </div>

                    {/* Chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="flex items-center gap-1.5 bg-zinc-100 text-zinc-700 text-sm px-3 py-1.5 rounded-xl font-bold border border-zinc-200/50">
                        <User size={16} /> {vehicle.seating_capacity} Seats
                      </span>
                      <span className="flex items-center gap-1.5 bg-zinc-100 text-zinc-700 text-sm px-3 py-1.5 rounded-xl font-bold border border-zinc-200/50">
                        <Settings2 size={16} /> {vehicle.transmission}
                      </span>
                      <span className="flex items-center gap-1.5 bg-zinc-100 text-zinc-700 text-sm px-3 py-1.5 rounded-xl font-bold border border-zinc-200/50">
                        <Zap size={16} /> {vehicle.fuel_type}
                      </span>
                    </div>

                    {/* Features */}
                    {vehicle.features && vehicle.features.length > 0 && (
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider mr-2">Includes:</span>
                        {vehicle.features.slice(0, 4).map((feature, idx) => (
                          <span key={idx} className="flex items-center gap-1 text-zinc-600 text-sm font-medium">
                            <CheckCircle2 size={14} className="text-emerald-500" /> {feature}
                          </span>
                        ))}
                        {vehicle.features.length > 4 && (
                          <span className="text-xs font-bold text-zinc-400">+{vehicle.features.length - 4} more</span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-zinc-100 flex justify-end">
                    <button
                      onClick={() => handleSelect(vehicle._id)}
                      className="group/btn relative overflow-hidden bg-black text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-black/20 hover:shadow-black/30 transition-all flex items-center gap-2"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Select & Book <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 h-full w-0 bg-zinc-800 transition-all duration-300 ease-out group-hover/btn:w-full z-0"></div>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SelectVehicle;
