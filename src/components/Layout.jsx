import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Receipt, 
  Menu, 
  LogOut, 
  X, 
  IndianRupee,
  RotateCcw,
  BarChart3,
  UserCircle,
  ChevronRight,
  ShoppingCart,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userRole, setUserRole] = useState('admin');
  const [userName, setUserName] = useState('Admin User');

  // Load role from local storage on mount
  useEffect(() => {
    const role = localStorage.getItem('userRole') || 'admin';
    const name = localStorage.getItem('userName') || 'User';
    setUserRole(role);
    setUserName(name);
  }, []);

  // Define Navigation Configs per Role
  const navConfig = {
    admin: [
      { path: '/', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/inventory', label: 'Inventory & Ripening', icon: Package },
      { path: '/distributors', label: 'Distributors', icon: Users },
      { path: '/billing', label: 'Billing & Invoices', icon: Receipt },
      { path: '/returnPage', label: 'Returns & Damage', icon: RotateCcw },
      { path: '/reports', label: 'Reports & Insights', icon: BarChart3 },
      { path: '/payments', label: 'Payments', icon: IndianRupee },
    ],
    distributor: [
      { path: '/distributorDashboard', label: 'My Dashboard', icon: LayoutDashboard },
      { path: '/browseOrder', label: 'Browse & Order', icon: ShoppingCart },
      { path: '/distributorReturns', label: 'Returns', icon: RotateCcw },
      { path: '/distributorOrders', label: 'Orders', icon: FileText },
      { path: '/distributorInvoices', label: 'Invoices', icon: Receipt },
      { path: '/distributorInventory', label: 'distributorInventory', icon: Package  },
      { path: '/distributorBillPay', label: 'distributorBillPay', icon: IndianRupee  },


    ],
  };

  const navItems = navConfig[userRole] || navConfig.admin;

  // Dynamic Theme Colors for Sidebar Highlights
  const themeColors = {
    admin: 'indigo',
    distributor: 'emerald'
  };
  const activeColor = themeColors[userRole] || 'indigo';

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 shadow-xl shadow-slate-200/50">
      {/* Brand Header */}
      <div className="p-8 flex items-center justify-between">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2"
          >
            Kellewala <motion.span 
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
              className="text-3xl inline-block origin-bottom-right"
            >🍌</motion.span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1.5"
          >
            {userRole === 'admin' ? 'Supply Chain Manager' : 'Distributor Portal'}
          </motion.p>
        </div>
        {isMobile && (
          <button 
            onClick={() => setIsSidebarOpen(false)} 
            className="md:hidden text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-slate-100 rounded-full"
          >
            <X size={24} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`relative group flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all duration-300 ease-out ${
                  isActive
                    ? `bg-${activeColor}-50 text-${activeColor}-700 shadow-sm shadow-${activeColor}-100`
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className={`absolute left-0 w-1.5 h-8 bg-${activeColor}-600 rounded-r-full`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                
                <div className="flex items-center gap-3.5 z-10">
                  <item.icon 
                    size={22} 
                    className={`transition-colors duration-300 ${isActive ? `text-${activeColor}-600` : 'text-slate-400 group-hover:text-slate-600'}`} 
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span className={`font-bold text-sm tracking-wide ${isActive ? 'font-black' : 'font-medium'}`}>{item.label}</span>
                </div>
                
                {isActive && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`w-1.5 h-1.5 rounded-full bg-${activeColor}-600`} 
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User Profile & Logout Section */}
      <div className="p-5 border-t border-slate-100 bg-slate-50/50">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 px-3 py-3 mb-3 bg-white rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-all"
        >
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-${activeColor}-100 to-${activeColor}-50 flex items-center justify-center text-${activeColor}-600 border border-${activeColor}-100`}>
            <UserCircle size={24} />
          </div>
          <div className="flex-1 overflow-hidden">
            <h4 className="text-sm font-black text-slate-800 truncate capitalize">{userName}</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide truncate">{userRole}</p>
          </div>
          <ChevronRight size={16} className="text-slate-300" />
        </motion.div>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="flex items-center justify-center gap-2.5 w-full px-4 py-3 text-sm font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors group"
        >
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
          Sign Out
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className={`flex h-screen bg-slate-50 selection:bg-${activeColor}-100 selection:text-${activeColor}-800 font-sans overflow-hidden`}>
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-80 shrink-0 z-30 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Drawer */}
      <motion.div 
        className={`fixed inset-y-0 left-0 w-80 bg-white z-50 md:hidden shadow-2xl`}
        initial={{ x: '-100%' }}
        animate={{ x: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        <SidebarContent isMobile={true} />
      </motion.div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Mobile Header - Glassmorphism */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur-md border-b border-slate-200 z-20 sticky top-0">
          <div className="flex items-center gap-2.5">
             <span className="text-2xl">🍌</span>
             <span className="font-black text-lg text-slate-900 tracking-tight">Kellewala</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors active:scale-95"
          >
            <Menu size={24} />
          </button>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth bg-slate-50 relative">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;