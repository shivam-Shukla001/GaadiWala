import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Settings2, Zap } from 'lucide-react';

const VehicleCard = ({ vehicle, index }) => {
  if (!vehicle) return null; // Safe guard
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white overflow-hidden border border-zinc-200 hover:border-zinc-300 hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col h-full rounded-[1.5rem]"
    >
      <div className="relative aspect-[4/3] bg-zinc-100 overflow-hidden">
        <img 
          src={vehicle.image || 'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1936&auto=format&fit=crop'} 
          alt={vehicle.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          {vehicle.category}
        </div>
        
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl font-black text-black shadow-lg shadow-black/10 text-sm">
          ₹{vehicle.price?.toLocaleString()}
        </div>
        
        {!vehicle.is_available && (
          <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-sm">
            Unavailable
          </div>
        )}
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h3 className="font-black text-xl text-zinc-900 leading-tight line-clamp-1 tracking-tight">
            {vehicle.name}
          </h3>
          <span className="shrink-0 bg-zinc-100 text-zinc-800 text-xs font-bold px-2 py-1 rounded-lg">
            {vehicle.year || 'N/A'}
          </span>
        </div>
        
        <p className="text-zinc-500 font-bold text-sm mb-4">
          {vehicle.brand} • {vehicle.condition}
        </p>

        {/* Mini features */}
        <div className="flex items-center gap-3 text-xs font-bold text-zinc-600 mb-5 pt-4 border-t border-zinc-100">
          <span className="flex items-center gap-1"><User size={14} /> {vehicle.seating_capacity || 4}</span>
          <div className="w-1 h-1 rounded-full bg-zinc-300"></div>
          <span className="flex items-center gap-1"><Settings2 size={14} /> {vehicle.transmission || 'Auto'}</span>
          <div className="w-1 h-1 rounded-full bg-zinc-300"></div>
          <span className="flex items-center gap-1"><Zap size={14} /> {vehicle.fuel_type || 'Petrol'}</span>
        </div>

        <Link 
          to={`/vehicles/${vehicle._id}`}
          className="mt-auto block w-full text-center py-3.5 bg-black hover:bg-zinc-800 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-black/20"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default VehicleCard;
