import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Car, 
  Calendar, 
  CreditCard,
  LogOut,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', path: '/admin/users', icon: Users },
  { name: 'Vehicles', path: '/admin/vehicles', icon: Car },
  { name: 'Bookings', path: '/admin/bookings', icon: Calendar },
  { name: 'Payments', path: '/admin/payments', icon: CreditCard },
];

const AdminSidebar = ({ onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-full flex-col bg-white border-r border-zinc-200">
      <div className="flex items-center justify-between px-6 py-6 border-b border-zinc-200 h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-black text-white p-2 rounded-xl flex items-center justify-center font-bold text-lg leading-none w-10 h-10 tracking-tighter">
            GW
          </div>
          <span className="font-extrabold text-xl tracking-tight text-black">
            GaadiWala <span className="text-sm font-medium text-zinc-500 ml-1">Admin</span>
          </span>
        </Link>
        <button onClick={onClose} className="md:hidden text-zinc-500 hover:text-black focus:outline-none">
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-colors ${
                  isActive
                    ? 'bg-black text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-black'
                }`
              }
              onClick={onClose}
            >
              <Icon 
                className={`mr-3 h-5 w-5 flex-shrink-0 ${
                  // isActive is not easily accessible here without a trick, so let CSS handle color inheritance
                  'text-inherit'
                }`}
              />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-zinc-200 p-4">
        <button
          onClick={handleLogout}
          className="group flex w-full items-center px-3 py-3 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
          Log out
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
