import { useState, useEffect } from 'react';
import api from '../../services/api';
import { AlertCircle, Trash2, Edit, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const AdminVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await api.get('/admin/vehicles');
      const data = response.data.data || response.data || [];
      setVehicles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch Vehicles Error:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Failed to load vehicles.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await api.delete(`/admin/vehicles/${id}`);
      setVehicles(vehicles.filter(v => v._id !== id));
    } catch (err) {
      alert('Failed to delete vehicle');
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Manage Vehicles</h2>
          <p className="text-sm text-zinc-500 mt-1">View, add, or remove platform vehicles.</p>
        </div>
        <Link 
          to="/vehicles/new"
          className="bg-black text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center hover:bg-zinc-800 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Vehicle
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-800 p-4 flex items-start gap-3 border border-red-100 rounded-xl">
          <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-600" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-200">
            <thead className="bg-zinc-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Vehicle</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Type</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Price/Km</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Provider</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-zinc-200">
              {vehicles.map((vehicle) => (
                <tr key={vehicle._id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {vehicle.images && vehicle.images[0] && (
                        <img className="h-10 w-16 rounded object-cover mr-3 border border-zinc-200" src={vehicle.images[0]} alt="" />
                      )}
                      <div>
                        <span className="text-sm font-bold text-zinc-900">{vehicle.brand} {vehicle.model}</span>
                        <div className="text-xs text-zinc-500">{vehicle.year} • {vehicle.color}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-zinc-100 text-zinc-800 uppercase">
                      {vehicle.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-zinc-900">
                    ₹{vehicle.pricePerKm}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">
                    {vehicle.owner?.name || 'Admin'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link to={`/vehicles/${vehicle._id}/edit`} className="text-blue-600 hover:text-blue-900 mr-4">
                      <Edit className="w-5 h-5 inline" />
                    </Link>
                    <button onClick={() => handleDelete(vehicle._id)} className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-5 h-5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {vehicles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 text-sm">No vehicles found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminVehicles;
