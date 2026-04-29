import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CarFront, Loader2, Save, AlertCircle, Image as ImageIcon, Settings2, DollarSign } from 'lucide-react';
import FormInput from '../components/common/FormInput';
import vehicleService from '../services/vehicleService';

const AddEditVehicle = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(isEditMode);
  const [apiError, setApiError] = useState('');

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: {
      category: 'ride',
      condition: 'New',
      fuel_type: 'Petrol',
      transmission: 'Automatic',
      seating_capacity: 4,
      base_fare: 50,
      per_km_rate: 10,
      is_available: true,
      features: ''
    }
  });

  const watchImage = watch('image');

  useEffect(() => {
    if (isEditMode) {
      const fetchVehicle = async () => {
        try {
          setIsFetching(true);
          const data = await vehicleService.getById(id);
          const vehicle = data.data || data;
          
          reset({
            ...vehicle,
            features: vehicle.features ? vehicle.features.join(', ') : ''
          });
        } catch (err) {
          setApiError('Failed to load vehicle data for editing.');
        } finally {
          setIsFetching(false);
        }
      };
      fetchVehicle();
    }
  }, [isEditMode, id, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    try {
      // Process features array
      const processedData = {
        ...data,
        features: data.features ? data.features.split(',').map(f => f.trim()).filter(f => f) : []
      };

      if (isEditMode) {
        await vehicleService.update(id, processedData);
      } else {
        await vehicleService.create(processedData);
      }
      navigate('/dashboard', { state: { message: `Vehicle ${isEditMode ? 'updated' : 'published'} successfully!` } });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to save vehicle. Please check your data.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="flex-grow flex items-center justify-center bg-zinc-50">
        <Loader2 className="animate-spin text-zinc-400" size={32} />
      </div>
    );
  }

  return (
    <div className="flex-grow bg-zinc-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        <Link to="/dashboard" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-1" />
          Back to Dashboard
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-white shadow-lg shadow-black/10">
              <CarFront size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
                {isEditMode ? 'Edit Vehicle Listing' : 'List New Vehicle'}
              </h1>
              <p className="text-sm font-medium text-zinc-500 mt-1">
                {isEditMode ? 'Update the details for this entry.' : 'Fill in the details to list a new vehicle on GaadiWala.'}
              </p>
            </div>
          </div>

          {apiError && (
            <div className="mb-8 bg-red-50 text-red-700 p-4 rounded-xl flex items-start gap-3 border border-red-200 shadow-sm">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <span className="text-sm font-bold">{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Image Preview Section */}
            <div className="bg-white p-8 rounded-[2rem] border border-zinc-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center gap-2 mb-6">
                <ImageIcon className="text-zinc-400" size={20} />
                <h3 className="font-extrabold text-zinc-900 text-xl tracking-tight">Vehicle Image</h3>
              </div>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1 w-full space-y-4">
                  <FormInput
                    label="Image URL"
                    placeholder="https://images.unsplash.com/photo-..."
                    {...register('image')}
                    error={errors.image?.message}
                  />
                  <p className="text-xs font-medium text-zinc-500 ml-1">Paste a high-quality image URL for best results.</p>
                </div>
                <div className="w-full md:w-64 h-40 bg-zinc-100 rounded-2xl border-2 border-dashed border-zinc-300 overflow-hidden flex items-center justify-center relative shrink-0">
                  {watchImage ? (
                     <img src={watchImage} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
                  ) : (
                    <div className="text-center p-4">
                      <ImageIcon className="mx-auto text-zinc-400 mb-2" size={24} />
                      <span className="text-xs font-bold text-zinc-400">Image Preview</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Basic Information */}
            <div className="bg-white p-8 rounded-[2rem] border border-zinc-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <CarFront className="text-zinc-400" size={20} />
                <h3 className="font-extrabold text-zinc-900 text-xl tracking-tight">Basic Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Brand / Make *"
                  placeholder="e.g. BMW, Audi"
                  {...register('brand', { required: 'Brand is required' })}
                  error={errors.brand?.message}
                />
                
                <FormInput
                  label="Model *"
                  placeholder="e.g. M4 Competition"
                  {...register('model', { required: 'Model is required' })}
                  error={errors.model?.message}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormInput
                  label="Year *"
                  type="number"
                  placeholder="2024"
                  {...register('year', { 
                    required: 'Year is required',
                    min: { value: 1900, message: 'Invalid year' },
                    max: { value: new Date().getFullYear() + 1, message: 'Invalid year' }
                  })}
                  error={errors.year?.message}
                />

                <FormInput
                  label="Value/Price ($) *"
                  type="number"
                  placeholder="85000"
                  {...register('price', { 
                    required: 'Price is required',
                    min: { value: 0, message: 'Price cannot be negative' }
                  })}
                  error={errors.price?.message}
                />

                <FormInput
                  label="Mileage (mi) *"
                  type="number"
                  placeholder="12000"
                  {...register('mileage', { 
                    required: 'Mileage is required',
                    min: { value: 0, message: 'Mileage cannot be negative' }
                  })}
                  error={errors.mileage?.message}
                />
              </div>
            </div>

            {/* Specifications & Features */}
            <div className="bg-white p-8 rounded-[2rem] border border-zinc-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Settings2 className="text-zinc-400" size={20} />
                <h3 className="font-extrabold text-zinc-900 text-xl tracking-tight">Specifications & Features</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-sm font-bold text-zinc-700 ml-1">Condition *</label>
                  <select
                    {...register('condition', { required: 'Condition is required' })}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition-all text-zinc-900"
                  >
                    <option value="New">New</option>
                    <option value="Used">Used</option>
                    <option value="Certified Pre-Owned">Certified Pre-Owned</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-sm font-bold text-zinc-700 ml-1">Fuel Type</label>
                  <select
                    {...register('fuel_type')}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition-all text-zinc-900"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="CNG">CNG</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-sm font-bold text-zinc-700 ml-1">Transmission</label>
                  <select
                    {...register('transmission')}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition-all text-zinc-900"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>

                <FormInput
                  label="Seats"
                  type="number"
                  {...register('seating_capacity')}
                />
              </div>

              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-sm font-bold text-zinc-700 ml-1">Features</label>
                <input
                  type="text"
                  placeholder="e.g. Sunroof, Bluetooth, Backup Camera (comma separated)"
                  {...register('features')}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white font-medium focus:outline-none focus:ring-2 focus:ring-black transition-all text-zinc-900"
                />
              </div>

              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-sm font-bold text-zinc-700 ml-1">Description *</label>
                <textarea
                  rows={4}
                  placeholder="Provide a detailed description of the vehicle's history and features..."
                  {...register('description', { 
                    required: 'Description is required',
                    minLength: { value: 10, message: 'Description should be at least 10 characters long' }
                  })}
                  className={`w-full px-4 py-3 rounded-xl border bg-zinc-50 focus:bg-white font-medium focus:outline-none focus:ring-2 transition-all resize-y ${
                    errors.description 
                      ? 'border-red-500 focus:ring-red-200' 
                      : 'border-zinc-200 focus:ring-black'
                  }`}
                />
                {errors.description && <p className="text-red-500 text-sm mt-1 ml-1 font-bold">{errors.description.message}</p>}
              </div>
            </div>

            {/* Booking Configuration */}
            <div className="bg-white p-8 rounded-[2rem] border border-zinc-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="text-zinc-400" size={20} />
                <h3 className="font-extrabold text-zinc-900 text-xl tracking-tight">Booking Configuration</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-sm font-bold text-zinc-700 ml-1">Category</label>
                  <select
                    {...register('category')}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition-all text-zinc-900"
                  >
                    <option value="ride">Ride (Cab)</option>
                    <option value="rental">Rental</option>
                    <option value="goods">Goods Transport</option>
                    <option value="ambulance">Ambulance</option>
                    <option value="mass">Mass Booking</option>
                  </select>
                </div>

                <FormInput
                  label="Base Fare (₹)"
                  type="number"
                  {...register('base_fare', { min: 0 })}
                />

                <FormInput
                  label="Per Km Rate (₹)"
                  type="number"
                  {...register('per_km_rate', { min: 0 })}
                />
              </div>

              <div className="mt-4 flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" {...register('is_available')} />
                  <div className="w-14 h-7 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-500"></div>
                  <span className="ml-3 text-sm font-extrabold text-zinc-900">Vehicle is Available for Booking</span>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 pt-4">
              <Link 
                to="/dashboard"
                className="px-6 py-4 font-bold text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-10 py-4 bg-black text-white font-extrabold text-lg rounded-xl hover:bg-zinc-800 transition-all shadow-lg shadow-black/20 disabled:opacity-70 disabled:shadow-none"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                {isEditMode ? 'Save Changes' : 'Publish Listing'}
              </button>
            </div>

          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddEditVehicle;
