import { useState, useEffect } from 'react';

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ShoppingCart, 
  User, 
  ChevronDown, 
  LogOut, 
  HelpCircle, 
  Tag, 
  Settings, 
  LayoutDashboard,
  Menu,
  X,
  ArrowLeft,
  Briefcase,
  Sun,
  Moon
} from 'lucide-react';

export default function Header({ search, setSearch }) {
  const navigate = useNavigate();
  const { items, cartBounce } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const { isAuthenticated, user, logout, isAdmin, isSeller } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const placeholder =
    location.pathname.startsWith('/restaurant')
      ? 'Search food...'
      : 'Search restaurants...';

  const showBack = location.pathname !== '/';

  const navLinks = [
    { name: 'My Orders', path: '/my-orders', icon: <Briefcase size={18} /> },
    { name: 'Offers', path: '/offers', icon: <Tag size={18} /> },
    { name: 'Help', path: '/help', icon: <HelpCircle size={18} /> },
  ];

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-dark-bg/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] py-3' 
          : 'bg-white dark:bg-dark-bg py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Logo & Back Button */}
          <div className="flex items-center gap-4">
            {showBack && (
              <motion.button 
                whileHover={{ scale: 1.1, x: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-card rounded-2xl transition-colors text-gray-800 dark:text-dark-text border border-transparent hover:border-gray-200 dark:hover:border-slate-700"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft size={20} />
              </motion.button>
            )}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: -10, scale: 1.1 }}
                className="w-11 h-11 bg-brand-orange rounded-2xl flex items-center justify-center text-white shadow-xl shadow-brand-orange/20 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                <Briefcase size={26} fill="currentColor" className="relative z-10" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-gray-900 dark:text-white group-hover:text-brand-orange transition-colors leading-none">
                  BLINKBITE
                </span>
                <span className="text-[10px] font-black text-brand-orange tracking-[0.2em] leading-none mt-1 opacity-80 uppercase">
                  Fast As u need
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-10">
            <div className="relative flex-1 max-w-lg group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 group-focus-within:text-brand-orange transition-colors duration-300">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder={placeholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-dark-card border-2 border-transparent focus:border-brand-orange/30 focus:bg-white dark:focus:bg-dark-bg rounded-2xl transition-all duration-300 outline-none text-sm font-semibold text-gray-800 dark:text-dark-text shadow-sm group-hover:shadow-md"
              />
            </div>
            
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className={`relative flex items-center gap-2.5 font-bold text-xs uppercase tracking-[0.15em] transition-all hover:text-brand-orange group ${
                    location.pathname === link.path ? 'text-brand-orange' : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <span className={`p-2.5 rounded-2xl transition-all duration-300 ${
                    location.pathname === link.path 
                      ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20' 
                      : 'bg-gray-50 dark:bg-dark-card group-hover:bg-brand-orange/10'
                  }`}>
                    {link.icon}
                  </span>
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div 
                      layoutId="nav-active"
                      className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-orange rounded-full"
                    />
                  )}
                </Link>
              ))}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-3 rounded-2xl bg-gray-50 dark:bg-dark-card hover:bg-gray-100 dark:hover:bg-slate-700 transition-all text-gray-800 dark:text-dark-text border border-transparent hover:border-gray-200 dark:hover:border-slate-600"
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Sun size={20} className="text-yellow-400 fill-yellow-400/20" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Moon size={20} className="text-brand-orange fill-brand-orange/10" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Cart */}
            <Link 
              to="/cart" 
              className="relative p-3 bg-gray-50 dark:bg-dark-card rounded-2xl text-gray-800 dark:text-dark-text hover:bg-brand-orange hover:text-white transition-all duration-300 group border border-transparent hover:border-brand-orange/20"
            >
              <motion.div
                animate={cartBounce ? { scale: [1, 1.2, 0.9, 1.1, 1], rotate: [0, -5, 5, -3, 3, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
              </motion.div>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span 
                    key={count}
                    initial={{ scale: 0, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0, y: 10 }}
                    className="absolute -top-1.5 -right-1.5 bg-brand-green text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white dark:border-dark-bg shadow-lg shadow-brand-green/20"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Auth/Profile */}
            <div className="relative">
              {isAuthenticated ? (
                <div className="relative">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 p-1.5 pr-5 bg-gray-50 dark:bg-dark-card rounded-2xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-all border border-transparent hover:border-gray-200 dark:hover:border-slate-600 group"
                  >
                    <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-orange/20 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                      <User size={20} className="relative z-10" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider leading-none">
                        {user.name.split(' ')[0]}
                      </span>
                      <span className="text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">
                        Account
                      </span>
                    </div>
                    <ChevronDown size={14} className={`text-gray-400 transition-transform duration-500 ${isProfileOpen ? 'rotate-180 text-brand-orange' : ''}`} />
                  </motion.button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: "spring", damping: 25, stiffness: 400 }}
                        className="absolute right-0 mt-4 w-64 bg-white/95 dark:bg-dark-card/95 backdrop-blur-xl rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 dark:border-slate-700/50 overflow-hidden py-3 z-50"
                      >
                        <div className="px-6 py-4 mb-2 border-b border-gray-50 dark:border-slate-700/50">
                          <p className="text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">Signed in as</p>
                          <p className="text-sm font-black text-gray-900 dark:text-white truncate">{user.email}</p>
                        </div>
                        
                        <Link 
                          to="/my-orders" 
                          className="flex items-center gap-4 px-6 py-3.5 text-xs font-black text-gray-700 dark:text-dark-text hover:bg-brand-orange/10 hover:text-brand-orange transition-all uppercase tracking-widest group"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <div className="p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl group-hover:bg-brand-orange group-hover:text-white transition-all shadow-sm">
                            <Briefcase size={18} />
                          </div>
                          My Orders
                        </Link>
                        {isAdmin && (
                          <Link 
                            to="/admin" 
                            className="flex items-center gap-4 px-6 py-3.5 text-xs font-black text-gray-700 dark:text-dark-text hover:bg-brand-orange/10 hover:text-brand-orange transition-all uppercase tracking-widest group"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <div className="p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl group-hover:bg-brand-orange group-hover:text-white transition-all shadow-sm">
                              <Settings size={18} />
                            </div>
                            Admin Panel
                          </Link>
                        )}
                        {isSeller && (
                          <Link 
                            to="/seller/dashboard" 
                            className="flex items-center gap-4 px-6 py-3.5 text-xs font-black text-gray-700 dark:text-dark-text hover:bg-brand-orange/10 hover:text-brand-orange transition-all uppercase tracking-widest group"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <div className="p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl group-hover:bg-brand-orange group-hover:text-white transition-all shadow-sm">
                              <LayoutDashboard size={18} />
                            </div>
                            Vendor Portal
                          </Link>
                        )}
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center gap-4 px-6 py-3.5 text-xs font-black text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all uppercase tracking-widest group"
                        >
                          <div className="p-2.5 bg-red-50 dark:bg-red-900/20 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-all shadow-sm">
                            <LogOut size={18} />
                          </div>
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link 
                    to="/login" 
                    className="px-6 py-3 text-xs font-black text-gray-700 dark:text-dark-text hover:text-brand-orange transition-all uppercase tracking-[0.2em]"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-8 py-3.5 text-xs font-black bg-brand-orange text-white rounded-2xl hover:bg-brand-orange/90 transition-all shadow-xl shadow-brand-orange/25 uppercase tracking-[0.2em] relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="relative z-10">Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-3 bg-gray-50 dark:bg-dark-card rounded-2xl text-gray-800 dark:text-dark-text border border-transparent active:border-brand-orange transition-all"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-dark-bg z-[70] shadow-2xl lg:hidden flex flex-col overflow-hidden"
            >
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white">
                      <Briefcase size={22} fill="currentColor" />
                    </div>
                    <span className="text-xl font-black tracking-tighter dark:text-white">BLINKBITE</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 bg-gray-50 dark:bg-dark-card rounded-xl"
                  >
                    <X size={20} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.path}
                      to={link.path} 
                      className="flex items-center gap-4 text-sm font-black text-gray-800 dark:text-gray-200 uppercase tracking-widest group"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="p-3 bg-gray-50 dark:bg-dark-card rounded-2xl group-active:bg-brand-orange group-active:text-white transition-colors">
                        {link.icon}
                      </span>
                      {link.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-auto pt-8 border-t border-gray-100 dark:border-slate-800 flex flex-col gap-6">
                  {isAuthenticated ? (
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-dark-card rounded-[24px]">
                        <div className="w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-orange/20">
                          <User size={24} />
                        </div>
                        <div className="flex flex-col">
                          <p className="font-black text-gray-900 dark:text-white uppercase tracking-tight leading-none">{user.name}</p>
                          <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1.5">{user.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-4 px-2">
                        {isAdmin && (
                          <Link to="/admin" className="flex items-center gap-4 text-xs font-black text-gray-700 dark:text-gray-300 uppercase tracking-[0.2em]" onClick={() => setIsMobileMenuOpen(false)}>
                            <Settings size={18} /> Admin Panel
                          </Link>
                        )}
                        {isSeller && (
                          <Link to="/seller/dashboard" className="flex items-center gap-4 text-xs font-black text-gray-700 dark:text-gray-300 uppercase tracking-[0.2em]" onClick={() => setIsMobileMenuOpen(false)}>
                            <LayoutDashboard size={18} /> Vendor Portal
                          </Link>
                        )}
                        <button onClick={handleLogout} className="flex items-center gap-4 text-xs font-black text-red-500 uppercase tracking-[0.2em]">
                          <LogOut size={18} /> Sign Out
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <Link 
                        to="/login" 
                        className="w-full py-4 text-center text-xs font-black text-gray-800 dark:text-white border-2 border-gray-100 dark:border-slate-800 rounded-2xl uppercase tracking-[0.2em]"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Login
                      </Link>
                      <Link 
                        to="/register" 
                        className="w-full py-4 text-center text-xs font-black bg-brand-orange text-white rounded-2xl shadow-xl shadow-brand-orange/20 uppercase tracking-[0.2em]"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Get Started
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
