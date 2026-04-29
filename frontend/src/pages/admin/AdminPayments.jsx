import { useState, useEffect } from 'react';
import api from '../../services/api';
import { AlertCircle, CreditCard, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await api.get('/admin/payments');
      setPayments(response.data.data);
    } catch (err) {
      setError('Failed to load payments.');
    } finally {
      setLoading(false);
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
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Manage Payments</h2>
        <p className="text-sm text-zinc-500 mt-1">View payment records aggregated from all booking types.</p>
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
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">User</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Booking Type</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Amount</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-zinc-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-zinc-200">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-zinc-900">{payment.user?.name || 'Unknown'}</span>
                      <span className="text-xs text-zinc-500">{payment.user?.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-zinc-100 text-zinc-800">
                      {payment.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-zinc-900">
                    ₹{payment.amount}
                    <div className="text-xs text-zinc-500 font-normal mt-0.5 capitalize">{payment.method}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full capitalize ${
                      payment.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                      payment.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-zinc-400" />
                      {format(new Date(payment.date), 'MMM dd, yyyy')}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {payments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 text-sm">No payment records found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPayments;
