import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex-grow flex items-center justify-center py-20 px-4 bg-zinc-50">
      <div className="max-w-md w-full text-center flex flex-col items-center">
        <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mb-8 shadow-sm">
          <AlertCircle size={40} className="text-zinc-400" />
        </div>
        <h1 className="text-6xl font-bold text-zinc-900 mb-4 tracking-tight">404</h1>
        <h2 className="text-2xl font-semibold text-zinc-800 mb-4">Page not found</h2>
        <p className="text-zinc-500 mb-10">
          We couldn't find the page you're looking for. It might have been moved, deleted, or perhaps the URL is incorrect.
        </p>
        <Link 
          to="/" 
          className="inline-flex flex-row items-center justify-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
