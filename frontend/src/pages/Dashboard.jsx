import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  MapPin, 
  Navigation,
  Compass,
  History,
  Clock,
  CarFront, 
  TrendingUp, 
  Activity,
  Loader2,
  AlertCircle,
  Trash2,
  Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import VehicleCard from '../components/vehicles/VehicleCard';
import VehicleSkeleton from '../components/vehicles/VehicleSkeleton';
import { motion } from 'framer-motion';
import vehicleService from '../services/vehicleService';

const Dashboard = () => {
  const { user } = useAuth();
  const [myVehicles, setMyVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');

  const fetchMyVehicles = async () => {
    try {
      setIsLoading(true);
      const data = await vehicleService.getAll();
      const allVehicles = Array.isArray(data) ? data : data.data || [];
      
      const userId = user?.id || user?._id;
      const filtered = (allVehicles || []).filter(v => {
        if (!v) return false;
        const ownerId = v.user?._id || v.user || v.owner?._id || v.owner;
        return ownerId === userId;
      });
      
      setMyVehicles(filtered);
    } catch (err) {
      setError('Failed to fetch your vehicles from the backend.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchMyVehicles();
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to completely delete this listing?')) return;
    
    try {
      await vehicleService.delete(id);
      setMyVehicles(prev => prev.filter(v => v._id !== id));
    } catch (err) {
      alert('Failed to delete vehicle: ' + (err.response?.data?.message || err.message));
    }
  };

  // Safe Stats Math
  const totalVehiclesCount = myVehicles.length;
  const preOwnedCount = myVehicles.filter(v => ['Used', 'Certified Pre-Owned'].includes(v.condition)).length;
  const portfolioTotal = myVehicles.reduce((sum, v) => sum + (v.price || 0), 0);

  return (
    <div className="flex-grow bg-zinc-50 font-sans pb-20">
      {/* 
        ========================================
        HERO DASHBOARD: MOBILITY BOOKING 
        ========================================
      */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            
            {/* Booking Card Module */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-zinc-100"
            >
              <h1 className="text-3xl font-extrabold text-black mb-6 tracking-tight">
                Get a ride
              </h1>
              
              <div className="relative flex flex-col gap-4 mb-6">
                {/* Route connecting line */}
                <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-zinc-200 pointer-events-none z-0"></div>

                {/* Pickup Input */}
                <div className="relative z-10 flex items-center bg-zinc-100 rounded-xl px-4 py-3 border border-transparent focus-within:border-black focus-within:bg-white transition-all">
                  <div className="w-4 h-4 rounded-full bg-black shrink-0 mr-4"></div>
                  <input 
                    type="text" 
                    placeholder="Pickup location" 
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full bg-transparent outline-none font-bold text-black placeholder:text-zinc-500 placeholder:font-semibold"
                  />
                  <Navigation size={18} className="text-black ml-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity" />
                </div>

                {/* Destination Input */}
                <div className="relative z-10 flex items-center bg-zinc-100 rounded-xl px-4 py-3 border border-transparent focus-within:border-black focus-within:bg-white transition-all">
                  <div className="w-4 h-4 rounded-sm bg-black shrink-0 mr-4"></div>
                  <input 
                    type="text" 
                    placeholder="Where to?" 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-transparent outline-none font-bold text-black placeholder:text-zinc-500 placeholder:font-semibold"
                  />
                </div>
              </div>

              <div className="flex gap-3 mb-6 overflow-x-auto scrollbar-hide pb-2">
                {['Home', 'Work', 'Airport', 'Station'].map(shortcut => (
                  <button key={shortcut} className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-widest rounded-lg shrink-0 transition-colors">
                    {shortcut}
                  </button>
                ))}
              </div>

              <button className="w-full bg-black text-white font-bold text-lg py-4 rounded-xl hover:bg-zinc-800 transition-all shadow-md flex items-center justify-center gap-2">
                <Search size={20} strokeWidth={2.5} /> Search Rides
              </button>
            </motion.div>

            {/* Quick Promos & Welcome Area */}
            <div className="hidden lg:flex flex-col gap-6">
              <h2 className="text-4xl font-extrabold tracking-tight text-black leading-tight">
                Welcome back, {user?.name || 'Explorer'}.<br/>
                <span className="text-zinc-400">Where are we heading today?</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <Link to="/vehicles" className="group bg-zinc-50 hover:bg-zinc-100 p-6 rounded-3xl border border-zinc-200 transition-colors flex flex-col justify-between h-40">
                  <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
                    <Compass size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-black group-hover:underline">Explore Fleet</h3>
                    <p className="text-sm font-medium text-zinc-500 mt-1 line-clamp-1">Browse available cars</p>
                  </div>
                </Link>

                <div className="group bg-zinc-50 hover:bg-zinc-100 p-6 rounded-3xl border border-zinc-200 transition-colors flex flex-col justify-between h-40 cursor-pointer">
                  <div className="w-10 h-10 bg-zinc-200 text-black rounded-full flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-black group-hover:underline">Recent Trips</h3>
                    <p className="text-sm font-medium text-zinc-500 mt-1 line-clamp-1">View your history</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 
        ========================================
        MY GARAGE: SELLER / HOST MANAGEMENT 
        ========================================
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-10">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-zinc-200 pb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-black tracking-tight mb-2">My Garage</h2>
            <p className="text-zinc-500 font-medium text-base">Manage your listed properties and hosting metrics.</p>
          </div>
          
          <Link 
            to="/vehicles/new"
            className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-100 text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors shrink-0 border border-transparent shadow-sm"
          >
            <Plus size={18} strokeWidth={3} /> Host a Vehicle
          </Link>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
            <span className="font-black text-zinc-400 uppercase tracking-widest text-xs">Active Listings</span>
            <div className="text-3xl font-extrabold text-black">{isLoading ? '-' : totalVehiclesCount}</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
            <span className="font-black text-zinc-400 uppercase tracking-widest text-xs">Pre-Owned Market</span>
            <div className="text-3xl font-extrabold text-black">{isLoading ? '-' : preOwnedCount}</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
            <span className="font-black text-zinc-400 uppercase tracking-widest text-xs">Portfolio Value</span>
            <div className="text-3xl font-extrabold text-black">{isLoading ? '-' : '$' + portfolioTotal.toLocaleString()}</div>
          </div>
        </div>

        {/* Vehicle Render List */}
        <div>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
              {[1, 2, 3, 4].map(i => <VehicleSkeleton key={i} />)}
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-800 p-8 rounded-2xl flex items-center justify-center border border-red-100">
              <AlertCircle size={24} className="mr-3 text-red-600" />
              <p className="font-bold">{error}</p>
            </div>
          ) : myVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {myVehicles.map((vehicle, i) => (
                <div key={vehicle._id || i} className="relative group flex flex-col h-full">
                  <VehicleCard vehicle={vehicle} index={i} />
                  
                  {/* Garage Overlay Controls */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-10">
                    <Link to={`/vehicles/${vehicle._id}/edit`} className="bg-white border border-zinc-200 text-black text-xs font-bold px-4 py-2 rounded-lg shadow hover:bg-zinc-50 transition-colors">
                      Edit
                    </Link>
                    <button 
                      onClick={(e) => { e.preventDefault(); handleDelete(vehicle._id); }}
                      className="bg-black text-white text-xs font-bold px-3 py-2 rounded-lg shadow hover:bg-zinc-800 transition-colors flex items-center justify-center"
                    >
                      <Trash2 size={16} strokeWidth={2.5}/>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border-2 border-dashed border-zinc-200 rounded-3xl p-12 text-center flex flex-col items-center">
              <CarFront size={48} className="text-zinc-300 mb-4" />
              <h3 className="text-xl font-bold text-black mb-2">No active listings</h3>
              <p className="text-zinc-500 mb-6 font-medium">Start earning by hosting your first vehicle.</p>
              <Link to="/vehicles/new" className="px-6 py-3 bg-black text-white font-bold rounded-xl hover:bg-zinc-800">
                Host Vehicle
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
