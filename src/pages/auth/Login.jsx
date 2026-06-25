import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  School, 
  ShieldCheck,
  ShieldAlert,
  Moon,
  Sun,
  Sparkles,
  Users,
  ArrowLeft,
  Database,
  Trash2
} from 'lucide-react';
import LoginForm from '../../components/auth/LoginForm';
import GoogleLoginButton from '../../components/auth/GoogleLoginButton';
import AuthDivider from '../../components/auth/AuthDivider';
import AuthLoader from '../../components/auth/AuthLoader';
import toast from 'react-hot-toast';

const Login = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Interface States
  const [accessDeniedState, setAccessDeniedState] = useState(null); // stores denied email if any
  const [typingIndex, setTypingIndex] = useState(0);
  const [recentLogins, setRecentLogins] = useState([]);
  
  // Typewriter banner rotation
  const headlines = [
    "Attendance Tracking Simplified",
    "Real-Time Student Analytics",
    "Secure Cloud Administration",
    "Instant Parent-Teacher Sync",
    "Automated Fees & Payroll"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTypingIndex((prev) => (prev + 1) % headlines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Fetch past logins from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('school_erp_recent_logins');
    if (stored) {
      try {
        setRecentLogins(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Securely redirect authenticated sessions
  useEffect(() => {
    if (isAuthenticated && user && !loading) {
      const from = location.state?.from?.pathname || `/${user.role}/dashboard`;
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, user, loading, navigate, location]);

  const handleLoginSuccess = (authenticatedUser) => {
    // Record login dynamically to localized profiles list
    let list = [];
    const stored = localStorage.getItem('school_erp_recent_logins');
    if (stored) {
      try { list = JSON.parse(stored); } catch (e) {}
    }

    // Filter duplicates and prepend newest
    list = list.filter((item) => item.email !== authenticatedUser.email);
    list.unshift({
      name: authenticatedUser.name,
      email: authenticatedUser.email,
      role: authenticatedUser.role,
      avatar: authenticatedUser.avatar,
      loginMethod: authenticatedUser.loginMethod,
      timestamp: new Date().toISOString()
    });

    list = list.slice(0, 3); // limit to 3 device profiles
    localStorage.setItem('school_erp_recent_logins', JSON.stringify(list));
    setRecentLogins(list);

    navigate(`/${authenticatedUser.role}/dashboard`);
  };

  const handleAccessDenied = (email) => {
    setAccessDeniedState(email || 'unauthorized@gmail.com');
  };

  const handleClearHistory = (e) => {
    e.stopPropagation();
    localStorage.removeItem('school_erp_recent_logins');
    setRecentLogins([]);
    toast.success('Device profile history cleared');
  };

  // Securely masks emails for privacy compliance in the UI
  const maskEmail = (emailAddress) => {
    if (!emailAddress) return '';
    const [local, domain] = emailAddress.split('@');
    if (!domain) return emailAddress;
    if (local.length <= 3) {
      return `${local.substring(0, 1)}***@${domain}`;
    }
    return `${local.substring(0, 2)}***${local.substring(local.length - 1)}@${domain}`;
  };

  // Render high-fidelity full-page loader while checking session restorations
  if (loading) {
    return <AuthLoader label="Restoring secured institutional session..." />;
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-slate-50 p-4 dark:bg-slate-950 transition-colors duration-500 overflow-hidden font-sans">
      
      {/* 1. ANIMATED FLOATING BACKGROUND ORBS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -90, 40, 0],
            scale: [1, 1.15, 0.9, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-10 top-12 h-[350px] w-[350px] rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-[100px] md:h-[500px] md:w-[500px]" 
        />
        <motion.div 
          animate={{
            x: [0, -100, 60, 0],
            y: [0, 80, -60, 0],
            scale: [1, 0.85, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-20 -bottom-16 h-[400px] w-[400px] rounded-full bg-indigo-500/10 dark:bg-indigo-600/5 blur-[120px] md:h-[600px] md:w-[600px]" 
        />
        <motion.div 
          animate={{
            x: [0, 40, -50, 0],
            y: [0, 60, -30, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/3 bottom-12 h-[250px] w-[250px] rounded-full bg-emerald-500/5 dark:bg-emerald-600/3 blur-[90px]" 
        />

        {/* Dynamic Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)]" />
      </div>

      {/* 2. THEME CONTROLLER IN FLOATING BADGE */}
      <motion.button
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleTheme}
        className="absolute top-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/70 shadow-lg shadow-slate-100/40 backdrop-blur-xl hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none dark:hover:bg-slate-850 transition-all cursor-pointer"
        title="Toggle Theme"
      >
        {isDarkMode ? (
          <Sun className="h-5 w-5 text-amber-500 animate-pulse" />
        ) : (
          <Moon className="h-5 w-5 text-slate-600" />
        )}
      </motion.button>

      {/* 3. RESPONSIVE CONTAINER */}
      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT SIDEBAR: Branding, Service statistics & Device profile managers */}
          <div className="hidden lg:flex lg:col-span-7 flex-col text-left space-y-8 pr-6">
            
            {/* Logo details */}
            <div className="space-y-3">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/20"
              >
                <School className="h-8 w-8" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-1"
              >
                <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white leading-none">
                  EduCore Pro <span className="text-sm align-middle font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-blue-550 text-white dark:bg-blue-950/40 dark:text-blue-400">ERP</span>
                </h1>
                <p className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Secure Institutional Access Portal
                </p>
              </motion.div>
            </div>

            {/* Rotating ERP Service Headlines */}
            <div className="h-16 flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={typingIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-2.5 text-slate-650 dark:text-slate-350"
                >
                  <Sparkles className="h-5 w-5 text-indigo-500 shrink-0" />
                  <span className="text-xl font-bold tracking-wide font-sans">{headlines[typingIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Secure status cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl border border-slate-100/60 bg-white/40 p-6 shadow-xl backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/30"
            >
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 flex items-center gap-1.5">
                <Database className="h-4 w-4 text-blue-500" />
                Institutional System Status
              </h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-white/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="block text-2xl font-black text-blue-600 dark:text-blue-400">99.9%</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Service Uptime</span>
                </div>
                <div className="p-3 bg-white/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="block text-2xl font-black text-emerald-600 dark:text-emerald-400">12,450+</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Sessions</span>
                </div>
                <div className="p-3 bg-white/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="block text-2xl font-black text-purple-600 dark:text-purple-400">TLS 1.3</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Encryption</span>
                </div>
              </div>
            </motion.div>

            {/* Device-cached active login widgets (dynamically masked for security) */}
            {recentLogins.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
              >
                <div className="flex justify-between items-center px-1">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-indigo-500" />
                    Device Session Cache
                  </h4>
                  <button 
                    onClick={handleClearHistory}
                    className="text-[10px] font-extrabold uppercase tracking-wider text-red-500 hover:text-red-650 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Trash2 className="h-3 w-3" /> Clear History
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {recentLogins.map((profile) => (
                    <div
                      key={profile.email}
                      className="group flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-white/40 backdrop-blur-md dark:border-slate-850 dark:bg-slate-900/30 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={profile.avatar} 
                          alt={profile.name} 
                          className="h-10 w-10 rounded-xl object-cover bg-slate-150 dark:bg-slate-800 ring-2 ring-slate-100/50" 
                        />
                        <div className="truncate max-w-[150px]">
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate leading-tight">{profile.name}</p>
                          <p className="text-[10px] text-slate-400 dark:text-slate-550 truncate leading-tight mt-0.5">{maskEmail(profile.email)}</p>
                        </div>
                      </div>

                      <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full capitalize ${
                        profile.role === 'principal' 
                          ? 'bg-amber-500/10 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400' 
                          : profile.role === 'teacher' 
                          ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400' 
                          : 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400'
                      }`}>
                        {profile.role}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT SIDEBAR: The Secure Auth glass card */}
          <div className="col-span-1 lg:col-span-5 w-full flex justify-center">
            <AnimatePresence mode="wait">
              
              {/* ACCESS RESTRICTED SCREEN */}
              {accessDeniedState ? (
                <motion.div
                  key="access-denied-screen"
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-lg animate-blur"
                >
                  <div className="rounded-[2.5rem] border border-red-100/80 bg-white/70 p-6 md:p-10 shadow-2xl backdrop-blur-2xl dark:border-red-950/30 dark:bg-slate-900/60 transition-all">
                    
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-950/40 dark:text-red-400 shadow-lg shadow-red-500/10">
                      <ShieldAlert className="h-9 w-9 animate-pulse" />
                    </div>

                    <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 text-center">
                      Access Restricted
                    </h2>
                    
                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-center font-medium">
                      Your authenticated Google Account (<span className="font-extrabold text-red-650 dark:text-red-400">{maskEmail(accessDeniedState)}</span>) is not authorized to access this institution.
                    </p>

                    {/* Explanatory guidelines tooltip containing security guidelines without exposing emails */}
                    <div className="my-6 rounded-2xl border border-dashed border-red-200/50 bg-red-50/20 p-4 text-[11px] font-semibold text-slate-600 dark:border-red-900/20 dark:bg-red-950/5 dark:text-slate-400 text-left space-y-2.5 leading-relaxed">
                      <p className="font-black text-red-700 dark:text-red-400 uppercase tracking-wider">Access Requirements</p>
                      <p>
                        Institutional systems restrict login sessions to registered staff and student credentials. External addresses that are not recognized inside the school's identity directories are blocked automatically for data protection.
                      </p>
                      <p className="border-t border-slate-100 dark:border-slate-800/80 pt-2 font-medium">
                        💡 <span className="font-black">Sandbox Test Suffix:</span> To successfully log in via simulated Google accounts, enter an email containing either <code className="px-1 bg-slate-100 rounded text-blue-600 dark:bg-slate-950 dark:text-blue-400 font-bold">principal</code>, <code className="px-1 bg-slate-100 rounded text-blue-600 dark:bg-slate-950 dark:text-blue-400 font-bold">teacher</code>, or <code className="px-1 bg-slate-100 rounded text-blue-600 dark:bg-slate-950 dark:text-blue-400 font-bold">student</code>.
                      </p>
                    </div>

                    {/* Return button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setAccessDeniedState(null)}
                      className="w-full py-3.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg dark:bg-slate-850 dark:hover:bg-slate-800"
                    >
                      <ArrowLeft className="h-4.5 w-4.5" />
                      <span>Return to Sign-in</span>
                    </motion.button>

                  </div>
                </motion.div>
              ) : (

                /* STANDARD LOGIN CARD */
                <motion.div
                  key="login-card-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-lg"
                >
                  <div className="rounded-[2.5rem] border border-slate-100 bg-white/70 p-6 md:p-10 shadow-2xl backdrop-blur-2xl dark:border-slate-800/80 dark:bg-slate-900/60 transition-all duration-500 text-center">
                    
                    {/* Header Branding */}
                    <div className="mb-6 flex flex-col items-center">
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: 8 }}
                        className="mb-3.5 flex lg:hidden h-12 w-12 items-center justify-center rounded-xl bg-blue-650 shadow-xl shadow-blue-500/20 text-white"
                      >
                        <School className="h-7 w-7" />
                      </motion.div>
                      
                      <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-1.5 leading-none lg:text-3xl">
                        Welcome to EduCore
                      </h2>
                      
                      <p className="mt-2 text-xs text-slate-400 dark:text-slate-500 leading-normal max-w-xs font-semibold">
                        Enter your credentials below to access your school portal.
                      </p>
                    </div>

                    {/* 1. MANUAL LOGIN FORM */}
                    <LoginForm onLoginSuccess={handleLoginSuccess} />

                    {/* 2. AUTH DIVIDER */}
                    <AuthDivider />

                    {/* 3. GOOGLE SIGN IN BUTTON */}
                    <GoogleLoginButton 
                      onLoginSuccess={handleLoginSuccess} 
                      onAccessDenied={handleAccessDenied} 
                    />

                    {/* Footer */}
                    <div className="mt-8 border-t border-slate-100 pt-5 dark:border-slate-800/80 text-center space-y-2">
                      <div className="flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        <span>Secured Institutional Cryptography</span>
                      </div>
                      <div className="flex justify-center gap-4 text-[10px] font-bold text-slate-450 dark:text-slate-500">
                        <a href="#" className="hover:underline hover:text-blue-650 dark:hover:text-blue-400">Privacy Protocol</a>
                        <span>•</span>
                        <a href="#" className="hover:underline hover:text-blue-650 dark:hover:text-blue-400">Institutional Help Desk</a>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
