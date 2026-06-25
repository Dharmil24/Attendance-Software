import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  School,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';
import Modal from '../common/Modal';
import toast from 'react-hot-toast';

const LoginForm = ({ onLoginSuccess }) => {
  const { loginWithEmail } = useAuth();
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Validation/Error States
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  // Forgot Password Modal State
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');

  // Validate fields on submit
  const validateForm = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError('');
    
    if (!validateForm()) {
      toast.error('Please correct the validation errors');
      return;
    }

    setIsLoading(true);

    try {
      const user = await loginWithEmail(email, password, rememberMe);
      if (onLoginSuccess) {
        onLoginSuccess(user);
      }
    } catch (err) {
      console.error('Manual login error:', err);
      if (err.message === 'invalid-credentials') {
        setGeneralError('Invalid account details. This email address does not match any registered school profile.');
      } else if (err.message === 'wrong-password') {
        setGeneralError('Authentication failed. Incorrect password entered. Please try again.');
      } else {
        setGeneralError(err.message || 'An unexpected authentication error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotError('');

    if (!forgotEmail) {
      setForgotError('Please enter your email address');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(forgotEmail)) {
      setForgotError('Please enter a valid email format');
      return;
    }

    setForgotLoading(true);

    // Simulate password reset request in School ERP system
    setTimeout(() => {
      setForgotLoading(false);
      const normalizedEmail = forgotEmail.toLowerCase().trim();
      const isRegistered = ['principal@school.com', 'teacher@school.com', 'student@school.com'].includes(normalizedEmail);

      if (isRegistered) {
        toast.success(`A password reset link was sent to ${normalizedEmail}! Please check your inbox.`, {
          duration: 5000,
          icon: '✉️'
        });
        setIsForgotOpen(false);
        setForgotEmail('');
      } else {
        setForgotError('Access Denied. This email address is not enrolled in the School ERP database.');
      }
    }, 1200);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5 text-left">
        
        {/* Animated General Error Alert */}
        <AnimatePresence>
          {generalError && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              className="overflow-hidden"
            >
              <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/60 p-4 text-xs font-semibold text-red-700 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-[13px] uppercase tracking-wider mb-0.5">Authorization Failed</p>
                  <p className="leading-relaxed font-medium">{generalError}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Input Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Email or Institutional Username
          </label>
          <div className="relative rounded-2xl transition-all duration-300">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 dark:text-slate-550 pointer-events-none">
              <Mail className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              placeholder="e.g. principal@school.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: '' });
                if (generalError) setGeneralError('');
              }}
              className={`w-full rounded-2xl border bg-white/40 px-4 py-3.5 pl-11 text-[13px] font-semibold outline-none transition-all dark:bg-slate-900/30 dark:text-white ${
                errors.email 
                  ? 'border-red-500 ring-2 ring-red-500/10' 
                  : 'border-slate-200 hover:border-slate-350 focus:border-blue-600 focus:ring-4 focus:ring-blue-500/15 dark:border-slate-800 dark:focus:border-blue-500 dark:focus:ring-blue-500/10'
              }`}
            />
          </div>
          {errors.email && (
            <motion.p 
              initial={{ opacity: 0, y: -5 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-[10px] font-extrabold text-red-500 pl-1 uppercase tracking-wider"
            >
              {errors.email}
            </motion.p>
          )}
        </div>

        {/* Password Input Field */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Security Password
            </label>
            <button
              type="button"
              onClick={() => setIsForgotOpen(true)}
              className="text-xs font-extrabold text-blue-650 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors uppercase tracking-wider cursor-pointer hover:underline"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative rounded-2xl transition-all duration-300">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 dark:text-slate-550 pointer-events-none">
              <Lock className="h-4.5 w-4.5" />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: '' });
                if (generalError) setGeneralError('');
              }}
              className={`w-full rounded-2xl border bg-white/40 px-4 py-3.5 pl-11 pr-12 text-[13px] font-semibold outline-none transition-all dark:bg-slate-900/30 dark:text-white ${
                errors.password 
                  ? 'border-red-500 ring-2 ring-red-500/10' 
                  : 'border-slate-200 hover:border-slate-350 focus:border-blue-600 focus:ring-4 focus:ring-blue-500/15 dark:border-slate-800 dark:focus:border-blue-500 dark:focus:ring-blue-500/10'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 dark:text-slate-550 hover:text-slate-650 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </button>
          </div>
          {errors.password && (
            <motion.p 
              initial={{ opacity: 0, y: -5 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-[10px] font-extrabold text-red-500 pl-1 uppercase tracking-wider"
            >
              {errors.password}
            </motion.p>
          )}
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center">
          <label className="flex items-center gap-2.5 cursor-pointer group text-slate-600 dark:text-slate-400 select-none">
            <div className="relative">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="sr-only peer"
              />
              <div className="h-5 w-5 rounded-lg border border-slate-250 bg-white/40 peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all dark:border-slate-800 dark:bg-slate-900/30 flex items-center justify-center dark:peer-checked:bg-blue-550">
                <svg className="h-3 w-3 text-white scale-0 peer-checked:scale-100 transition-transform stroke-[3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <span className="text-[13px] font-semibold text-slate-550 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200 transition-colors">
              Remember me on this browser
            </span>
          </label>
        </div>

        {/* Action Button */}
        <Button
          type="submit"
          className="w-full py-4 text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-650/10 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.01] active:scale-95 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-650 dark:hover:bg-blue-600"
          isLoading={isLoading}
        >
          <span>Authenticate & Portal In</span>
          <ArrowRight className="h-4.5 w-4.5" />
        </Button>
      </form>

      {/* Forgot Password Premium Dialog Modal */}
      <Modal
        isOpen={isForgotOpen}
        onClose={() => {
          setIsForgotOpen(false);
          setForgotEmail('');
          setForgotError('');
        }}
        title="Forgot Institutional Credentials?"
        className="max-w-md border border-slate-100 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95"
      >
        <div className="text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-650 dark:bg-blue-950/40 dark:text-blue-400 shadow-md">
            <School className="h-7 w-7" />
          </div>
          
          <div className="space-y-1">
            <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1">
              Reset Password <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
            </h4>
            <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
              Enter your registered school email address below. We'll verify your enrollment status and dispatch password reset details.
            </p>
          </div>

          <form onSubmit={handleForgotSubmit} className="space-y-4 text-left pt-2">
            
            {/* Modal Error Alert */}
            {forgotError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-[11px] font-bold text-red-650 dark:border-red-950/20 dark:bg-red-950/10 dark:text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{forgotError}</span>
              </motion.div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Registered School Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  placeholder="e.g. teacher@school.com"
                  value={forgotEmail}
                  onChange={(e) => {
                    setForgotEmail(e.target.value);
                    if (forgotError) setForgotError('');
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4.5 py-3 pl-10 text-[13px] font-semibold outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-900/50 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsForgotOpen(false);
                  setForgotEmail('');
                  setForgotError('');
                }}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-550 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 transition-colors"
              >
                Cancel
              </button>
              <Button
                type="submit"
                className="flex-1 py-2.5 text-xs font-black uppercase tracking-wider bg-blue-650 hover:bg-blue-600 text-white"
                isLoading={forgotLoading}
              >
                Send Reset Link
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
};

export default LoginForm;
