import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Capture state message if coming from Register page
    if (location.state?.message) {
      setSuccessMsg(location.state.message);
      // Clean up state so refresh doesn't show it again
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    setSuccessMsg('');
    try {
      const response = await authService.login(data);
      console.log('Login API Response:', response);
      
      const { token, ...user } = response.data;
      
      login(user, token);
      console.log('Stored User in Context:', user);
      console.log('Detected Role:', user.role);
      
      if (user.role === 'admin') {
        console.log('Redirecting to: /admin/dashboard');
        navigate('/admin/dashboard', { replace: true });
      } else {
        console.log('Redirecting to: /dashboard');
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to authenticate. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-zinc-50 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full space-y-8 bg-white p-8 sm:p-12 border border-zinc-200"
        style={{ borderRadius: '24px' }}
      >
        <div className="flex flex-col items-start px-1">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 mb-2">
            Welcome back
          </h2>
          <p className="text-sm text-zinc-500 font-medium">
            Enter your details to access your account.
          </p>
        </div>

        {successMsg && (
          <div className="bg-emerald-50 text-emerald-800 p-4 flex items-start gap-3 border border-emerald-100 rounded-xl">
            <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-emerald-600" />
            <span className="text-sm font-medium">{successMsg}</span>
          </div>
        )}

        {apiError && (
          <div className="bg-red-50 text-red-800 p-4 flex items-start gap-3 border border-red-100 rounded-xl">
            <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-600" />
            <span className="text-sm font-medium">{apiError}</span>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6">
            <FormInput
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              error={errors.email?.message}
            />

            <div className="space-y-1">
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium text-zinc-900 ml-1 opacity-0">Password</label>
                <Link to="#" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <FormInput
                label="Password"
                type="password"
                placeholder="••••••••"
                {...register('password', { 
                  required: 'Password is required'
                })}
                error={errors.password?.message}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full flex justify-center items-center py-4 px-4 text-sm font-bold rounded-xl text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-zinc-100 text-center">
          <p className="text-sm text-zinc-600">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-black hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
