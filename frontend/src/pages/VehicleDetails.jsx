import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Gauge, Tag, CheckCircle2, ShieldAlert, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import vehicleService from '../services/vehicleService';

const VehicleDetails = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        setIsLoading(true);
        const data = await vehicleService.getById(id);
        setVehicle(data.data || data); 
      } catch (err) {
        setError('Vehicle not found or server error.');
      } finally {
        setIsLoading(false);
      }
    };
    if (id) {
        fetchVehicle();
    } else {
        setError('Invalid Vehicle ID');
        setIsLoading(false);
    }
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex-grow flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-zinc-300" size={40} />
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center bg-zinc-50 px-4">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-extrabold text-black mb-2">Error</h2>
        <p className="text-zinc-500 mb-6 font-medium">{error}</p>
        <Link to="/vehicles" className="bg-black text-white px-6 py-3 rounded-xl font-bold">Back to Vehicles</Link>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-white py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <Link to="/vehicles" className="inline-flex items-center text-sm font-bold text-black border border-zinc-200 px-4 py-2 rounded-xl hover:bg-zinc-50 mb-8 transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Link>
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="w-full lg:w-3/5 space-y-4">
            <div className="aspect-[16/10] bg-zinc-100 rounded-2xl flex items-center justify-center border border-zinc-200 overflow-hidden relative">
              <span className="text-zinc-400 font-bold uppercase tracking-widest text-sm">Image Pending Upload</span>
            </div>
          </div>

          <div className="w-full lg:w-2/5 flex flex-col">
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1.5 bg-zinc-100 text-black text-xs font-bold rounded uppercase tracking-widest">
                  {vehicle.condition || 'Used'}
                </span>
                {vehicle.status === 'Available' || !vehicle.status ? (
                  <span className="px-3 py-1.5 bg-green-50 text-green-700 flex items-center gap-1.5 text-xs font-bold rounded uppercase tracking-widest">
                    <CheckCircle2 size={14} /> Available
                  </span>
                ) : (
                  <span className="px-3 py-1.5 bg-zinc-900 text-white flex items-center gap-1.5 text-xs font-bold rounded uppercase tracking-widest">
                    <ShieldAlert size={14} /> Sold
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-extrabold text-black tracking-tight leading-none mb-4">
                {vehicle.brand || 'Unknown'} {vehicle.model || ''}
              </h1>
              <div className="text-3xl font-extrabold text-black mb-10 pb-8 border-b border-zinc-200 flex items-end gap-2">
                ${(vehicle.price || 0).toLocaleString()}
                <span className="text-sm tracking-normal font-medium text-zinc-500 mb-1">Total Price</span>
              </div>

              <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-10">
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">Year</span>
                  <span className="text-lg font-bold text-black">{vehicle.year || 'N/A'}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">Mileage</span>
                  <span className="text-lg font-bold text-black">{(vehicle.mileage || 0).toLocaleString()} mi</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">Brand</span>
                  <span className="text-lg font-bold text-black">{vehicle.brand || 'N/A'}</span>
                </div>
              </div>

              <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 mb-10">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">Seller Information</h3>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center font-bold text-white text-lg">
                    {vehicle.owner?.name?.charAt(0) || 'U'}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold text-black">{vehicle.owner?.name || 'Verified User'}</span>
                    <span className="text-sm font-medium text-zinc-500">{vehicle.owner?.email || 'Contact hidden'}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-zinc-800 transition-all text-lg">
                  Request Information
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="mt-20 max-w-3xl">
          <h2 className="text-2xl font-extrabold text-black mb-6">Vehicle Details</h2>
          <p className="text-zinc-600 font-medium leading-relaxed whitespace-pre-wrap text-lg">
            {vehicle.description || 'No description provided.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
