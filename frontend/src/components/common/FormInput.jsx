import { useState, forwardRef } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const FormInput = forwardRef(({ 
  label, 
  type = 'text', 
  error, 
  placeholder,
  ...rest 
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium text-zinc-900 ml-1">
        {label}
      </label>
      <div className="relative relative w-full">
        <input
          ref={ref}
          type={isPassword && showPassword ? 'text' : type}
          placeholder={placeholder}
          className={`w-full px-4 py-3 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${
            error 
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
              : 'border-zinc-200 focus:border-zinc-500 focus:ring-zinc-100'
          }`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 focus:outline-none"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && (
        <div className="flex items-center gap-1.5 text-red-500 text-sm mt-1 ml-1">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;
