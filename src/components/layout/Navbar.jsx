import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Search, 
  Moon, 
  Sun, 
  User, 
  LogOut, 
  Menu,
  Settings
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 md:px-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar}
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
        >
          <Menu className="h-6 w-6 text-slate-600 dark:text-slate-400" />
        </button>
        
        <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800 md:flex">
          <Search className="h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="bg-transparent text-sm outline-none dark:text-slate-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={toggleTheme}
          title="Toggle Theme"
          className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-amber-500" />
          ) : (
            <Moon className="h-5 w-5 text-slate-600" />
          )}
        </button>

        {/* Hide Bell for Principal as per request */}
        {user?.role !== 'principal' && (
          <button 
            onClick={() => navigate(`/${user?.role}/announcements`)}
            className="relative rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>
        )}

        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 rounded-xl p-1 pr-3 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <img 
              src={user?.avatar} 
              alt="Avatar" 
              className="h-8 w-8 rounded-lg object-cover ring-2 ring-blue-500/20" 
            />
            <div className="hidden text-left md:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="text-xs capitalize text-slate-500">{user?.role}</p>
            </div>
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <>
                <div 
                  className="fixed inset-0 z-[-1]" 
                  onClick={() => setIsProfileOpen(false)} 
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-2 border-b border-slate-100 p-3 dark:border-slate-800 text-left">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{user?.name}</p>
                    <p className="text-[11px] text-slate-450 dark:text-slate-450 truncate mt-0.5">{user?.email}</p>
                    
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold border ${
                        user?.role === 'principal' 
                          ? 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/10' 
                          : user?.role === 'teacher' 
                          ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/10' 
                          : 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/10'
                      } capitalize`}>
                        ● {user?.role}
                      </span>
                      
                      {user?.loginMethod === 'google' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-bold text-red-650 dark:bg-red-950/20 dark:text-red-400 border border-red-100/30">
                          Google Connected
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200/50">
                          Manual Secure
                        </span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => { navigate(user?.role === 'principal' ? '/principal/settings' : `/${user?.role}/profile`); setIsProfileOpen(false); }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <User className="h-4 w-4" />
                    My Profile
                  </button>
                  <button 
                    onClick={() => { navigate(user?.role === 'principal' ? '/principal/settings' : `/${user?.role}/settings`); setIsProfileOpen(false); }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                  <button 
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
