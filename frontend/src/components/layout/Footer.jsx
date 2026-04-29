import { Car } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link to="/" className="flex items-center gap-2 text-zinc-900">
              <Car size={24} className="text-zinc-700" />
              <span className="font-bold text-xl tracking-tight">GaadiWala</span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-xs text-center md:text-left">
              The premium marketplace to discover, buy, and sell exceptional vehicles.
            </p>
          </div>

          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-zinc-900 text-sm">Platform</span>
              <Link to="/vehicles" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Browse Vehicles</Link>
              <Link to="/login" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Sell your Car</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-zinc-900 text-sm">Company</span>
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">About</a>
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Contact</a>
            </div>
          </div>
          
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-400">
            &copy; {currentYear} GaadiWala Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
