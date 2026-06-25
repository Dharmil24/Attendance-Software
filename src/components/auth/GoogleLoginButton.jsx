import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowRight, 
  Mail, 
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import Modal from '../common/Modal';
import toast from 'react-hot-toast';

const GoogleLoginButton = ({ onLoginSuccess, onAccessDenied }) => {
  const { 
    loginWithGoogleReal, 
    loginWithGoogleMock, 
    isRealFirebase 
  } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isMockModalOpen, setIsMockModalOpen] = useState(false);
  const [customEmail, setCustomEmail] = useState('');
  const [customEmailError, setCustomEmailError] = useState('');

  // Handle Google Login Trigger
  const handleClick = async () => {
    if (isRealFirebase) {
      setIsLoading(true);
      try {
        const user = await loginWithGoogleReal();
        if (onLoginSuccess) {
          onLoginSuccess(user);
        }
      } catch (err) {
        console.error('Google authorization error:', err);
        if (err.message === 'access-denied') {
          if (onAccessDenied) onAccessDenied();
        } else if (err.message === 'google-popup-closed') {
          toast.error('Sign-in canceled. Popup closed by user.');
        } else {
          toast.error(err.message || 'Firebase Google Sign-In failed.');
        }
      } finally {
        setIsLoading(false);
      }
    } else {
      // Prompt user with realistic simulated Google sign-in modal
      setIsMockModalOpen(true);
    }
  };

  const handleCustomEmailSubmit = async (e) => {
    e.preventDefault();
    setCustomEmailError('');
    
    if (!customEmail) {
      setCustomEmailError('Please enter your Google account email');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(customEmail)) {
      setCustomEmailError('Please enter a valid email format');
      return;
    }

    setIsLoading(true);
    const targetEmail = customEmail.toLowerCase().trim();

    try {
      const user = await loginWithGoogleMock(targetEmail);
      setIsMockModalOpen(false);
      setCustomEmail('');
      if (onLoginSuccess) {
        onLoginSuccess(user);
      }
    } catch (err) {
      console.error('Google simulated error:', err);
      if (err.message === 'access-denied') {
        setIsMockModalOpen(false);
        setCustomEmail('');
        if (onAccessDenied) {
          onAccessDenied(targetEmail);
        } else {
          toast.error('Access Denied. Account not enrolled.');
        }
      } else {
        toast.error('Mock authentication failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="w-full relative py-3.5 px-6 rounded-2xl border border-slate-250 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-850 cursor-pointer overflow-hidden group z-10"
        disabled={isLoading}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-indigo-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="h-4.5 w-4.5 animate-spin rounded-full border-2 border-slate-550 border-t-transparent dark:border-slate-350" />
            <span className="text-[10px] tracking-wider animate-pulse">Connecting to Google...</span>
          </div>
        ) : (
          <>
            {/* Google Logo SVG */}
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </>
        )}
      </motion.button>

      {/* Simulated Google Sign-In Input Modal */}
      <Modal
        isOpen={isMockModalOpen}
        onClose={() => {
          if (!isLoading) {
            setIsMockModalOpen(false);
            setCustomEmail('');
            setCustomEmailError('');
          }
        }}
        title=""
        className="max-w-md bg-white p-0 dark:bg-slate-900 border-none shadow-2xl overflow-hidden rounded-[2rem]"
      >
        <div className="p-6 md:p-8 space-y-6">
          
          {/* Authentic Google branding header */}
          <div className="text-center space-y-2.5">
            <div className="flex justify-center items-center gap-1">
              <svg className="h-6 w-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span className="font-extrabold text-slate-800 dark:text-slate-200 text-sm font-sans tracking-wide">Google</span>
            </div>
            
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white font-sans">Sign in with Google</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                to continue to <span className="font-extrabold text-blue-650 dark:text-blue-400">School ERP Platform</span>
              </p>
            </div>
          </div>

          {/* Form to enter custom Google account */}
          <form onSubmit={handleCustomEmailSubmit} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Email or phone
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  placeholder="e.g. principal.wilson@school.com"
                  value={customEmail}
                  onChange={(e) => {
                    setCustomEmail(e.target.value);
                    if (customEmailError) setCustomEmailError('');
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-3 pl-10 text-[13px] font-semibold outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white"
                  disabled={isLoading}
                  autoFocus
                />
              </div>
              {customEmailError && (
                <p className="text-[10px] font-extrabold text-red-500 pl-0.5 uppercase tracking-wider">
                  {customEmailError}
                </p>
              )}
            </div>

            {/* Simulated login guidelines tooltip */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/40 p-3.5 dark:border-slate-800/80 dark:bg-slate-950/20">
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                💡 <span className="font-extrabold text-slate-700 dark:text-slate-200">Sandbox Rule:</span> Type any email address containing the keywords <code className="px-1 py-0.5 bg-slate-100 rounded text-blue-600 dark:bg-slate-850 dark:text-blue-400 font-bold">principal</code>, <code className="px-1 py-0.5 bg-slate-100 rounded text-blue-600 dark:bg-slate-850 dark:text-blue-400 font-bold">teacher</code>, or <code className="px-1 py-0.5 bg-slate-100 rounded text-blue-600 dark:bg-slate-850 dark:text-blue-400 font-bold">student</code> to instantly simulate authorization, or enter any other email to verify the access security shield.
              </p>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsMockModalOpen(false);
                  setCustomEmail('');
                  setCustomEmailError('');
                }}
                className="rounded-xl px-4 py-2.5 text-xs font-bold text-slate-550 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:bg-blue-700 transition-all flex items-center gap-1.5 shadow-lg shadow-blue-500/10 cursor-pointer"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Secure OAuth guidelines disclaimer */}
          <div className="text-[10px] leading-relaxed text-slate-450 dark:text-slate-550 border-t border-slate-100 dark:border-slate-800/80 pt-4 space-y-2 text-left font-medium">
            <p>
              To continue, Google will securely authenticate your browser session and share your name, profile picture, and verified authorization token with the School ERP hub.
            </p>
            <p className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              <span>TLS 1.3 Secure Connection Active.</span>
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default GoogleLoginButton;
