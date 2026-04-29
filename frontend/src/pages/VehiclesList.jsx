import { useState, useEffect } from 'react';
import { Search, Loader2, AlertCircle, Filter } from 'lucide-react';
import VehicleCard from '../components/vehicles/VehicleCard';
import VehicleSkeleton from '../components/vehicles/VehicleSkeleton';
import EmptyState from '../components/common/EmptyState';
import vehicleService from '../services/vehicleService';

const BRANDS = ['All', 'Audi', 'BMW', 'Mercedes-Benz', 'Porsche', 'Range Rover', 'Tesla'];

const VehiclesList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setIsLoading(true);
        const data = await vehicleService.getAll();
        const fetchedVehicles = Array.isArray(data) ? data : data.data || [];
        setVehicles(fetchedVehicles);
      } catch (err) {
        setError('Failed to load vehicles from the server.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  // Frontend Filter Logic - safe guard bindings
  const filteredVehicles = (vehicles || []).filter(v => {
    if (!v) return false;
    const brand = v.brand || '';
    const model = v.model || '';
    
    const matchesSearch = `${brand} ${model}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || brand === selectedBrand;
    return matchesSearch && matchesBrand;
  }).sort((a, b) => {
    return (b.year || 0) - (a.year || 0); // newest default for simplicity
  });

  return (
    <div className="flex-grow bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Header & Controls */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <h1 className="text-4xl font-extrabold text-black tracking-tight mb-2">Vehicles</h1>
              <p className="text-zinc-500 font-medium">Browse our exclusive fleet of vetted, high-quality rides.</p>
            </div>
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-zinc-400" size={18} />
              </div>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-zinc-100 border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-black focus:bg-white transition-all font-medium text-black placeholder:text-zinc-400"
              />
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 scrollbar-hide border-b border-zinc-100 mb-2">
            <div className="flex items-center gap-2 text-black mr-2 bg-zinc-100 px-3 py-1.5 rounded-lg shrink-0">
              <Filter size={14} />
              <span className="text-xs font-bold uppercase tracking-widest">Brand</span>
            </div>
            {BRANDS.map(brand => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors border ${
                  selectedBrand === brand 
                    ? 'bg-black text-white border-black' 
                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1,2,3,4,5,6,7,8].map(i => <VehicleSkeleton key={i} />)}
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-800 p-8 rounded-2xl flex flex-col items-center justify-center py-20 text-center">
            <AlertCircle size={40} className="mb-4 text-red-500" />
            <h3 className="text-xl font-bold mb-2">Connection Error</h3>
            <p className="text-sm font-medium">{error}</p>
          </div>
        ) : filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredVehicles.map((vehicle, i) => (
              <VehicleCard key={vehicle._id} vehicle={vehicle} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState 
            onAction={() => {
              setSearchTerm('');
              setSelectedBrand('All');
            }}
          />
        )}
      </div>
    </div>
  );
};

export default VehiclesList;
