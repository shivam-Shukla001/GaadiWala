import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Search as SearchIcon, Navigation } from 'lucide-react';
import FormInput from '../components/common/FormInput';
import LocationMap from '../components/maps/LocationMap';

const Search = () => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [distance, setDistance] = useState(null);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!pickup || !dropoff) return;

    const queryParams = new URLSearchParams({
      pickup: pickup || "",
      dropoff: dropoff || "",
      date: date || "",
      category: category || "",
      ...(distance && { distance })
    });

    navigate(`/select-vehicle?${queryParams.toString()}`);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Book a Ride</h1>
      
      <div className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <FormInput
                label="Pickup Location"
                type="text"
                placeholder="Enter pickup location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                required
              />
              <MapPin className="absolute right-4 top-[38px] text-zinc-400" size={20} />
            </div>

            <div className="relative">
              <FormInput
                label="Dropoff Location"
                type="text"
                placeholder="Enter dropoff location"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                required
              />
              <MapPin className="absolute right-4 top-[38px] text-zinc-400" size={20} />
            </div>

            <div className="relative">
              <FormInput
                label="Date & Time"
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <Calendar className="absolute right-4 top-[38px] text-zinc-400" size={20} />
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-700 mb-2">
                Vehicle Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all font-medium text-zinc-900 appearance-none"
              >
                <option value="">Any Category</option>
                <option value="ride">Ride (Cab)</option>
                <option value="rental">Rental</option>
                <option value="goods">Goods Transport</option>
                <option value="ambulance">Ambulance</option>
                <option value="mass">Mass Booking</option>
              </select>
            </div>
          </div>

          <div className="h-64 mt-6">
            <LocationMap 
              pickupStr={pickup} 
              dropStr={dropoff} 
              mode="standard" 
              onDistanceCalc={setDistance} 
            />
          </div>

          {distance && (
            <div className="flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 p-3 rounded-xl border border-green-200">
              <Navigation size={18} />
              <span>Estimated Route Distance: {distance} km</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 mt-4"
          >
            <SearchIcon size={20} />
            Search Available Vehicles
          </button>
        </form>
      </div>
    </div>
  );
};

export default Search;
