import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const RoleBasedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-rose-500/5 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-lg text-center"
        >
          <div className="rounded-[2.5rem] border border-slate-100 bg-white/70 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/60 md:p-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 dark:bg-rose-950/30 dark:text-rose-400">
              <ShieldAlert className="h-9 w-9 animate-pulse" />
            </div>

            <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 md:text-3xl">Access Restricted</h1>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your profile (<span className="font-bold text-slate-700 dark:text-slate-200">{user.email}</span>) does not have the required permissions to view the <span className="font-bold text-blue-600 dark:text-blue-400 capitalize">{allowedRole} Portal</span>.
            </p>

            <div className="my-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-850/40 text-xs font-semibold space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Your Assigned Role:</span>
                <span className="text-rose-500 dark:text-rose-400 font-extrabold capitalize">{user.role}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
                <span className="text-slate-400">Required Portal Access:</span>
                <span className="text-blue-500 dark:text-blue-400 font-extrabold capitalize">{allowedRole}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to={`/${user.role}/dashboard`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition-all hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" /> Go to My Portal
              </Link>
              
              <Link 
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-xs font-bold text-slate-650 hover:bg-slate-50 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-all"
              >
                Switch Account
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return children;
};

export default RoleBasedRoute;
