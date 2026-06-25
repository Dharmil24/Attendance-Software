import React from 'react';
import { motion } from 'framer-motion';
import { School, ShieldCheck } from 'lucide-react';

const AuthLoader = ({ label = 'Securing Institutional Session...' }) => {
  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-500 overflow-hidden">
      
      {/* Background soft blurred orbs for matching login page aesthetic */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-blue-500/5 dark:bg-blue-600/3 blur-[120px]" />
        <div className="absolute -right-1/4 -bottom-1/4 h-1/2 w-1/2 rounded-full bg-purple-500/5 dark:bg-purple-600/3 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-6">
        {/* Glowing Logo Structure */}
        <div className="relative">
          <motion.div
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="h-24 w-24 rounded-full border-2 border-dashed border-blue-600/40 dark:border-blue-500/40 flex items-center justify-center"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 m-auto h-16 w-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/25"
          >
            <School className="h-8 w-8" />
          </motion.div>

          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute -inset-2 rounded-full bg-blue-550/10 dark:bg-blue-500/5 blur-md -z-10"
          />
        </div>

        {/* Loading text with shimmer effect */}
        <div className="text-center space-y-2">
          <motion.p
            animate={{
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 font-sans"
          >
            {label}
          </motion.p>
          
          <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>AES-256 Validated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLoader;
