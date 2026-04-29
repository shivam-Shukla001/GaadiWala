import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import massBookingService from '../services/massBookingService';
import ambulanceService from '../services/ambulanceService';
import { CreditCard, Smartphone, Banknote, Wallet, ShieldCheck, Loader } from 'lucide-react';
import { motion } from 'framer-motion';

const Payment = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [method, setMethod] = useState('UPI');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const paymentOptions = [
    { id: 'UPI', label: 'UPI (GPay, PhonePe, Paytm)', icon: <Smartphone size={24} /> },
    { id: 'Card', label: 'Credit / Debit Card', icon: <CreditCard size={24} /> },
    { id: 'Wallet', label: 'Mobile Wallet', icon: <Wallet size={24} /> },
    { id: 'Cash', label: 'Cash on Arrival', icon: <Banknote size={24} /> },
  ];

  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    try {
      const paymentData = {
        paymentMethod: method,
        paymentStatus: 'paid'
      };

      if (type === 'mass-booking') {
        await massBookingService.updatePaymentStatus(id, paymentData);
      } else if (type === 'ambulance') {
        await ambulanceService.updatePaymentStatus(id, paymentData);
      } else {
        throw new Error('Invalid booking type');
      }

      // Mock processing delay
      setTimeout(() => {
        navigate(`/confirmation/${type}/${id}`);
      }, 1500);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Payment processing failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-xl border border-zinc-100 overflow-hidden"
      >
        <div className="p-6 text-center border-b border-zinc-100">
          <h1 className="text-2xl font-bold text-zinc-900">Select Payment Method</h1>
          <p className="text-zinc-500 text-sm mt-1">Secure and encrypted payment gateway</p>
        </div>

        <div className="p-8">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm text-center font-medium">
              {error}
            </div>
          )}

          <div className="space-y-4 mb-8">
            {paymentOptions.map((opt) => (
              <div 
                key={opt.id}
                onClick={() => setMethod(opt.id)}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  method === opt.id 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-zinc-200 hover:border-zinc-300'
                }`}
              >
                <div className={`p-2 rounded-full ${method === opt.id ? 'bg-green-500 text-white' : 'bg-zinc-100 text-zinc-500'}`}>
                  {opt.icon}
                </div>
                <div className="flex-1">
                  <span className={`font-semibold ${method === opt.id ? 'text-green-800' : 'text-zinc-700'}`}>
                    {opt.label}
                  </span>
                </div>
                {method === opt.id && (
                  <ShieldCheck className="text-green-500" size={24} />
                )}
              </div>
            ))}
          </div>

          <button
            onClick={handlePayment}
            disabled={loading}
            className={`w-full py-4 text-white rounded-xl font-bold text-lg shadow-lg flex justify-center items-center gap-2 transition-all ${
              loading ? 'bg-zinc-400 cursor-not-allowed' : 'bg-black hover:bg-zinc-800 shadow-zinc-200'
            }`}
          >
            {loading ? <Loader className="animate-spin" size={20} /> : <ShieldCheck size={20} />}
            {loading ? 'Processing Payment...' : `Pay via ${method}`}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Payment;
