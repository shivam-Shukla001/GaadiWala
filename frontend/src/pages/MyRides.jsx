import { useState, useEffect } from 'react';
import bookingService from '../services/bookingService';
import massBookingService from '../services/massBookingService';
import ambulanceService from '../services/ambulanceService';
import { Clock, CheckCircle, Car, Users, HeartPulse } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocation, Link } from 'react-router-dom';

const MyRides = () => {
  const [activeTab, setActiveTab] = useState('rides');
  const [rides, setRides] = useState([]);
  const [massBookings, setMassBookings] = useState([]);
  const [ambulances, setAmbulances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [ridesRes, massRes, ambRes] = await Promise.all([
          bookingService.getMyBookings(),
          massBookingService.getMyMassBookings(),
          ambulanceService.getMyAmbulanceRequests()
        ]);
        setRides(ridesRes.data?.data || []);
        setMassBookings(massRes || []);
        setAmbulances(ambRes || []);
      } catch (err) {
        setError('Failed to load your history');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [user]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': 
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-zinc-100 text-zinc-800';
    }
  };

  if (loading) return <div className="text-center py-20 font-bold text-xl">Loading your history...</div>;
  if (error) return <div className="text-center py-20 font-bold text-xl text-red-500">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6">
      {location.state?.message && (
        <div className="bg-green-50 text-green-800 p-4 rounded-xl mb-6 font-bold flex items-center gap-2 border border-green-200">
          <CheckCircle size={20} />
          {location.state.message}
        </div>
      )}

      <h1 className="text-4xl font-extrabold mb-8 tracking-tight">My Bookings</h1>
      
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 bg-zinc-100 p-1.5 rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab('rides')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'rides' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
        >
          <Car size={18} /> Standard Rides
        </button>
        <button 
          onClick={() => setActiveTab('mass')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'mass' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
        >
          <Users size={18} /> Mass Bookings
        </button>
        <button 
          onClick={() => setActiveTab('ambulance')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'ambulance' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
        >
          <HeartPulse size={18} /> Ambulances
        </button>
      </div>

      <div className="space-y-6">
        {/* Standard Rides */}
        {activeTab === 'rides' && (
          rides.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl border border-zinc-200 text-center">
              <p className="text-xl font-bold text-zinc-600">No standard rides booked yet.</p>
            </div>
          ) : (
            rides.map(booking => (
              <div key={booking._id} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
                <div className="flex justify-between items-center mb-4 border-b border-zinc-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${getStatusColor(booking.status)}`}>{booking.status}</span>
                    <span className="text-zinc-500 text-sm flex items-center gap-1"><Clock size={16}/> {new Date(booking.createdAt).toLocaleDateString()}</span>
                  </div>
                  <span className="font-extrabold text-xl">₹{booking.total_fare}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase">Pickup</p>
                    <p className="font-medium">{booking.pickup_location}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase">Dropoff</p>
                    <p className="font-medium">{booking.dropoff_location}</p>
                  </div>
                </div>
              </div>
            ))
          )
        )}

        {/* Mass Bookings */}
        {activeTab === 'mass' && (
          massBookings.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl border border-zinc-200 text-center">
              <p className="text-xl font-bold text-zinc-600">No mass bookings yet.</p>
            </div>
          ) : (
            massBookings.map(booking => (
              <div key={booking._id} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
                <div className="flex justify-between items-center mb-4 border-b border-zinc-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${getStatusColor(booking.status)}`}>{booking.status}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${booking.paymentStatus === 'paid' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{booking.paymentStatus}</span>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <span className="font-extrabold text-xl">₹{booking.estimatedFare}</span>
                    {booking.paymentStatus === 'paid' && (
                      <Link to={`/receipt/mass-booking/${booking._id}`} className="text-sm text-blue-600 hover:underline font-semibold">Receipt</Link>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="col-span-2">
                    <p className="text-xs text-zinc-400 font-bold uppercase">Route</p>
                    <p className="font-medium">{booking.pickup} → {booking.destination}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase">Vehicle</p>
                    <p className="font-medium capitalize">{booking.vehicleType.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase">Passengers</p>
                    <p className="font-medium">{booking.passengersCount}</p>
                  </div>
                </div>
              </div>
            ))
          )
        )}

        {/* Ambulances */}
        {activeTab === 'ambulance' && (
          ambulances.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl border border-zinc-200 text-center">
              <p className="text-xl font-bold text-zinc-600">No ambulance requests.</p>
            </div>
          ) : (
            ambulances.map(request => (
              <div key={request._id} className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-red-500"></div>
                <div className="flex justify-between items-center mb-4 border-b border-zinc-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${getStatusColor(request.status)}`}>{request.status}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${request.priorityLevel === 'critical' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'}`}>{request.priorityLevel}</span>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <span className="font-extrabold text-xl">₹{request.estimatedFare}</span>
                    {request.paymentStatus === 'paid' && (
                      <Link to={`/receipt/ambulance/${request._id}`} className="text-sm text-blue-600 hover:underline font-semibold">Receipt</Link>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="col-span-2">
                    <p className="text-xs text-zinc-400 font-bold uppercase">Location</p>
                    <p className="font-medium">{request.currentLocation}</p>
                    {request.hospitalDestination && <p className="text-sm text-zinc-500">To: {request.hospitalDestination}</p>}
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-zinc-400 font-bold uppercase">Patient</p>
                    <p className="font-medium">{request.patientDetails?.name}</p>
                    <p className="text-sm text-zinc-500">{request.emergencyType}</p>
                  </div>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
};

export default MyRides;
