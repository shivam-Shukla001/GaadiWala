import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    
    const payload = {
      name: data.name,
      email: data.email,
      password: data.password
    };

    try {
      const response = await authService.register(payload);
      const { token, ...user } = response.data;
      
      if (user && token) {
        login(user, token);
        navigate('/dashboard', { replace: true });
      } else {
        // Safe navigation to login flow with message context
        navigate('/login', { state: { message: 'Registration successful! Please log in to continue.' }, replace: true });
      }

    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create an account. Please try again.');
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
        className="max-w-xl w-full space-y-8 bg-white p-8 sm:p-12 border border-zinc-200"
        style={{ borderRadius: '24px' }}
      >
        <div className="flex flex-col items-start px-1">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 mb-2">
            Create an account
          </h2>
          <p className="text-sm text-zinc-500 font-medium">
            Join GaadiWala to start buying and selling instantly.
          </p>
        </div>

        {apiError && (
          <div className="bg-red-50 text-red-800 p-4 flex items-start gap-3 border border-red-100 rounded-xl">
            <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-600" />
            <span className="text-sm font-medium">{apiError}</span>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6">
            <FormInput
              label="Full Name"
              type="text"
              placeholder="John Doe"
              {...register('name', { 
                required: 'Full name is required',
                minLength: { value: 3, message: 'Name must be at least 3 characters' }
              })}
              error={errors.name?.message}
            />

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput
                label="Password"
                type="password"
                placeholder="••••••••"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
                })}
                error={errors.password?.message}
              />

              <FormInput
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword', { 
                  required: 'Please confirm your password',
                  validate: value => value === password || 'Passwords do not match'
                })}
                error={errors.confirmPassword?.message}
              />
            </div>
          </div>

          <div className="flex items-center px-1">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4 text-black focus:ring-black border-zinc-300 rounded"
              {...register('terms', { required: 'You must accept the terms' })}
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-zinc-700">
              I agree to the <Link to="#" className="font-semibold hover:underline">Terms of Service</Link>
            </label>
          </div>
          {errors.terms && <p className="text-red-600 text-sm px-1 font-medium">{errors.terms.message}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full flex justify-center items-center py-4 px-4 text-sm font-bold rounded-xl text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-zinc-100 text-center">
          <p className="text-sm text-zinc-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-black hover:underline">
              Log in instead
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
