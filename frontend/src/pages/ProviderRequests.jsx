import { useState, useEffect } from 'react';
import bookingService from '../services/bookingService';
import { Clock, MapPin, User, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProviderRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getProviderRequests();
      setRequests(res.data?.data || []);
    } catch (err) {
      setError('Failed to load your requests');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await bookingService.updateBookingStatus(id, status);
      // Refresh list
      fetchRequests();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-zinc-100 text-zinc-800';
    }
  };

  if (loading) return <div className="text-center py-20 font-bold text-xl">Loading requests...</div>;
  if (error) return <div className="text-center py-20 font-bold text-xl text-red-500">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6">
      <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Provider Dashboard</h1>
      <h2 className="text-2xl font-bold mb-6">Incoming Booking Requests</h2>
      
      {(requests || []).length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-zinc-200 text-center shadow-sm">
          <p className="text-xl font-bold text-zinc-600">No booking requests right now.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {(requests || []).map((request) => (
            <div key={request._id} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 pb-6 border-b border-zinc-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold">
                    <User size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{request.customer?.name || 'Customer'}</h3>
                    <p className="text-sm text-zinc-500 font-medium">Customer</p>
                  </div>
                </div>
                
                <div className="flex flex-col md:items-end gap-2">
                   <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider ${getStatusColor(request.status)} inline-block w-fit`}>
                    {request.status}
                  </span>
                  <p className="text-2xl font-extrabold">₹{request.total_fare}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div className="relative pl-8 space-y-6">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-zinc-200"></div>
                  <div className="relative">
                    <div className="absolute -left-[37px] top-1 bg-green-500 w-4 h-4 rounded-full border-4 border-white"></div>
                    <p className="text-sm text-zinc-500 font-bold uppercase mb-1">Pickup</p>
                    <p className="font-semibold">{request.pickup_location}</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[37px] top-1 bg-red-500 w-4 h-4 rounded-full border-4 border-white"></div>
                    <p className="text-sm text-zinc-500 font-bold uppercase mb-1">Dropoff</p>
                    <p className="font-semibold">{request.dropoff_location}</p>
                  </div>
                </div>
                
                <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100 h-fit">
                  <p className="text-sm text-zinc-500 font-bold mb-1">Vehicle Requested</p>
                  <p className="font-bold text-lg">{request.vehicle?.name}</p>
                  <p className="text-sm text-zinc-500">Distance: {request.distance} km</p>
                </div>
              </div>

              {request.status === 'pending' && (
                <div className="flex gap-4 pt-4 border-t border-zinc-100">
                  <button 
                    onClick={() => handleStatusUpdate(request._id, 'confirmed')}
                    className="flex-1 bg-black text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-zinc-800 transition-all"
                  >
                    <Check size={20} /> Accept Request
                  </button>
                  <button 
                    onClick={() => handleStatusUpdate(request._id, 'cancelled')}
                    className="flex-1 bg-red-50 text-red-600 border border-red-200 py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-red-100 transition-all"
                  >
                    <X size={20} /> Reject
                  </button>
                </div>
              )}

              {request.status === 'confirmed' && (
                <div className="flex gap-4 pt-4 border-t border-zinc-100">
                  <button 
                    onClick={() => handleStatusUpdate(request._id, 'ongoing')}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-blue-700 transition-all"
                  >
                    Start Trip
                  </button>
                </div>
              )}

              {request.status === 'ongoing' && (
                <div className="flex gap-4 pt-4 border-t border-zinc-100">
                  <button 
                    onClick={() => handleStatusUpdate(request._id, 'completed')}
                    className="w-full bg-green-600 text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-green-700 transition-all"
                  >
                    Complete Trip
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderRequests;
