import { useState, useEffect } from 'react';
import api from '../../services/api';
import { 
  Users, 
  Car, 
  Calendar, 
  Briefcase,
  Activity,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/stats');
        setStats(response.data.data);
      } catch (err) {
        setError('Failed to load dashboard statistics.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-800 p-4 flex items-start gap-3 border border-red-100 rounded-xl">
        <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-600" />
        <span className="text-sm font-medium">{error}</span>
      </div>
    );
  }

  const statCards = [
    { name: 'Total Users', value: stats.totalUsers, icon: Users, color: 'bg-blue-100 text-blue-600' },
    { name: 'Total Vehicles', value: stats.totalVehicles, icon: Car, color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Standard Bookings', value: stats.totalBookings, icon: Calendar, color: 'bg-emerald-100 text-emerald-600' },
    { name: 'Mass Bookings', value: stats.totalMassBookings, icon: Briefcase, color: 'bg-amber-100 text-amber-600' },
    { name: 'Ambulance Requests', value: stats.totalAmbulanceRequests, icon: Activity, color: 'bg-rose-100 text-rose-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Dashboard Overview</h2>
        <p className="text-sm text-zinc-500 mt-1">Platform statistics and activity summary.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {statCards.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              key={item.name}
              className="bg-white overflow-hidden rounded-2xl border border-zinc-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-500 truncate">{item.name}</p>
                  <p className="mt-2 text-3xl font-bold text-zinc-900">{item.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;
