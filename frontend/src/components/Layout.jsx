import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package,
  Box, 
  Warehouse, 
  ShoppingCart, 
  LogOut, 
  Settings as SettingsIcon, 
  Users,
  History,
  AlertTriangle,
  X 
} from 'lucide-react';
import api from '../services/api';
import Header from './Header';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  
  // NEW: State for Logout Confirmation
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    api.get('me/')
      .then(res => {
        setUser(res.data);
      })
      .catch(err => {
        if (err.response?.status === 401) {
          localStorage.clear();
          navigate('/login');
        }
      });
  }, [navigate]);

  const navItems = [
    { name: 'Dashboard', path: '/app', icon: <LayoutDashboard size={20}/> },
    { name: 'Inventory', path: '/app/inventory', icon: <Package size={20}/> },
    { name: 'Categories', path: '/app/categories', icon: <Box size={20}/> },
    { name: 'Warehouses', path: '/app/warehouses', icon: <Warehouse size={20}/> },
    { name: 'Orders', path: '/app/orders', icon: <ShoppingCart size={20}/> },
    { name: 'Suppliers', path: '/app/suppliers', icon: <Users size={20}/> },
    { name: 'Audit Log', path: '/app/transactions', icon: <History size={20}/> },
    { name: 'Settings', path: '/app/settings', icon: <SettingsIcon size={20}/> },
  ];

  const confirmLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-6 shadow-xl z-20">
        <h2 className="text-xl font-black tracking-tighter text-blue-400 mb-6 italic">SCM ENGINE</h2>
        
        <div className="flex items-center gap-3 p-4 mb-8 bg-slate-800/40 rounded-2xl border border-slate-700/50 shadow-inner">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/20">
            <Users size={18} className="text-white" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">
              {user ? user.username : 'Connecting...'}
            </p>
            <p className="text-[10px] text-blue-400 uppercase tracking-widest font-black">
              {user?.role || (user?.is_staff ? 'Administrator' : 'Operator')}
            </p>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`flex items-center gap-3 p-3 rounded-xl transition-all text-sm font-medium hover:translate-x-1 ${
                location.pathname === item.path 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'hover:bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <button 
            onClick={() => setShowLogoutModal(true)} // Open Modal instead of logging out
            className="flex items-center gap-3 p-3 w-full rounded-xl hover:bg-red-500/10 text-red-400 transition-all text-sm font-bold group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" /> 
            Logout
          </button>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-8 relative">
        <Header />
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* --- MODERN LOGOUT MODAL --- */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowLogoutModal(false)}
          ></div>
          
          {/* Modal Card */}
          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
            <button 
              onClick={() => setShowLogoutModal(false)}
              className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6 ring-4 ring-red-50/50">
                <AlertTriangle size={32} />
              </div>
              
              <h3 className="text-xl font-black text-slate-900 mb-2">Terminate Session?</h3>
              <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">
                Are you sure you want to log out of the SCM Engine? You will need to re-authenticate to access the command center.
              </p>

              <div className="flex w-full gap-3">
                <button 
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-3 px-4 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmLogout}
                  className="flex-1 py-3 px-4 bg-red-500 text-white rounded-xl font-bold text-sm hover:bg-red-600 shadow-lg shadow-red-200 transition-all"
                >
                  Yes, Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}