import { useState, useEffect } from 'react';
import api from '../../services/api';
import { AlertCircle, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const AdminBookings = () => {
  const [activeTab, setActiveTab] = useState('standard');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      let endpoint = '';
      if (activeTab === 'standard') endpoint = '/admin/bookings';
      else if (activeTab === 'mass') endpoint = '/admin/mass-bookings';
      else if (activeTab === 'ambulance') endpoint = '/admin/ambulance-requests';

      const response = await api.get(endpoint);
      const data = response.data.data || response.data || [];
      setData(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(`Fetch ${activeTab} Bookings Error:`, err.response?.data || err.message);
      setError(`Failed to load ${activeTab} bookings. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Manage Bookings</h2>
        <p className="text-sm text-zinc-500 mt-1">View and manage all platform bookings.</p>
      </div>

      <div className="flex space-x-1 bg-zinc-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('standard')}
          className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'standard' ? 'bg-white text-black shadow-sm' : 'text-zinc-500 hover:text-black'}`}
        >
          Standard
        </button>
        <button
          onClick={() => setActiveTab('mass')}
          className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'mass' ? 'bg-white text-black shadow-sm' : 'text-zinc-500 hover:text-black'}`}
        >
          Mass Booking
        </button>
        <button
          onClick={() => setActiveTab('ambulance')}
          className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'ambulance' ? 'bg-white text-black shadow-sm' : 'text-zinc-500 hover:text-black'}`}
        >
          Ambulance
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-800 p-4 flex items-start gap-3 border border-red-100 rounded-xl">
          <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-600" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200">
              <thead className="bg-zinc-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">User</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Details</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-zinc-200">
                {data.map((item) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-zinc-900">{item.customer?.name || item.user?.name || 'Unknown'}</div>
                      <div className="text-xs text-zinc-500">{item.customer?.email || item.user?.email || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900">
                      {activeTab === 'standard' && (
                        <div>
                          <span className="font-bold">{item.vehicle?.brand} {item.vehicle?.model}</span>
                          <div className="text-xs text-zinc-500">₹{item.total_fare || item.fare}</div>
                        </div>
                      )}
                      {activeTab === 'mass' && (
                        <div>
                          <span className="font-bold">{item.eventType}</span>
                          <div className="text-xs text-zinc-500">{item.vehiclesRequired} vehicles • ₹{item.totalFare}</div>
                        </div>
                      )}
                      {activeTab === 'ambulance' && (
                        <div>
                          <span className="font-bold">{item.urgencyLevel}</span>
                          <div className="text-xs text-zinc-500">{item.patientCondition} • ₹{item.totalFare}</div>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                        item.status === 'confirmed' || item.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' :
                        item.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                        item.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-zinc-400" />
                        {format(new Date(item.createdAt), 'MMM dd, yyyy')}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length === 0 && (
              <div className="text-center py-12">
                <p className="text-zinc-500 text-sm">No bookings found for this category.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;
