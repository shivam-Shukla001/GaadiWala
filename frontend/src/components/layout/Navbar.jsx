import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? "text-black font-bold" : "text-zinc-500 hover:text-black font-semibold transition-colors";
  };

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-zinc-200 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2 group">
            <div className="bg-black text-white p-2 rounded-xl flex items-center justify-center font-bold text-lg leading-none w-10 h-10 tracking-tighter">
              GW
            </div>
            <span className="font-extrabold text-xl tracking-tight text-black">
              GaadiWala
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`${isActive('/')}`}>Home</Link>
            <Link to="/vehicles" className={`${isActive('/vehicles')}`}>Vehicles</Link>
            
            <div className="flex items-center gap-4 ml-6 pl-6 border-l border-zinc-200">
              {user ? (
                <>
                  <Link to="/search" className="text-zinc-600 hover:text-black font-bold transition-colors">
                    Book Ride
                  </Link>
                  <Link to="/mass-booking" className="text-zinc-600 hover:text-black font-bold transition-colors">
                    Mass Booking
                  </Link>
                  <Link to="/ambulance" className="text-zinc-600 hover:text-black font-bold transition-colors">
                    Ambulance
                  </Link>
                  <Link to="/my-rides" className="text-zinc-600 hover:text-black font-bold transition-colors">
                    My Rides
                  </Link>
                  {user.role === 'provider' && (
                    <Link to="/provider/requests" className="text-zinc-600 hover:text-black font-bold transition-colors">
                      Provider
                    </Link>
                  )}
                  {user.role === 'admin' ? (
                    <Link to="/admin/dashboard" className="text-zinc-600 hover:text-black font-bold transition-colors">
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link to="/dashboard" className="text-zinc-600 hover:text-black font-bold transition-colors">
                      Dashboard
                    </Link>
                  )}
                  <button onClick={handleLogout} className="text-zinc-600 hover:text-black font-bold transition-colors">
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-zinc-600 hover:text-black font-bold transition-colors">
                    Log in
                  </Link>
                  <Link to="/register" className="bg-black hover:bg-zinc-800 text-white px-5 py-2.5 rounded-xl font-bold transition-all border border-transparent">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu}
              className="text-black hover:text-zinc-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200 shadow-xl absolute w-full left-0 top-20 h-screen z-40">
          <div className="px-6 py-6 flex flex-col gap-6">
            <Link 
              to="/" 
              onClick={closeMenu}
              className={`text-2xl tracking-tight ${location.pathname === '/' ? 'text-black font-extrabold' : 'text-zinc-500 font-bold'}`}
            >
              Home
            </Link>
            <Link 
              to="/vehicles" 
              onClick={closeMenu}
              className={`text-2xl tracking-tight ${location.pathname === '/vehicles' ? 'text-black font-extrabold' : 'text-zinc-500 font-bold'}`}
            >
              Vehicles
            </Link>
            <div className="pt-8 border-t border-zinc-100 flex flex-col gap-4">
              {user ? (
                <>
                  <Link 
                    to="/search" 
                    onClick={closeMenu}
                    className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                  >
                    Book Ride
                  </Link>
                  <Link 
                    to="/mass-booking" 
                    onClick={closeMenu}
                    className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                  >
                    Mass Booking
                  </Link>
                  <Link 
                    to="/ambulance" 
                    onClick={closeMenu}
                    className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                  >
                    Ambulance
                  </Link>
                  <Link 
                    to="/my-rides" 
                    onClick={closeMenu}
                    className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                  >
                    My Rides
                  </Link>
                  {user.role === 'provider' && (
                    <Link 
                      to="/provider/requests" 
                      onClick={closeMenu}
                      className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                    >
                      Provider Requests
                    </Link>
                  )}
                  {user.role === 'admin' ? (
                    <Link 
                      to="/admin/dashboard" 
                      onClick={closeMenu}
                      className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link 
                      to="/dashboard" 
                      onClick={closeMenu}
                      className="w-full text-center py-3 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                    >
                      Dashboard
                    </Link>
                  )}
                  <button 
                    onClick={handleLogout}
                    className="w-full text-center py-3 bg-black text-white rounded-xl font-bold text-lg"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={closeMenu}
                    className="w-full text-center py-4 bg-zinc-100 text-black rounded-xl font-bold text-lg"
                  >
                    Log in
                  </Link>
                  <Link 
                    to="/register" 
                    onClick={closeMenu}
                    className="w-full text-center py-4 bg-black text-white rounded-xl font-bold text-lg"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
