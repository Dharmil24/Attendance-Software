import React from 'react';
import { motion } from 'framer-motion';

const AuthDivider = () => {
  return (
    <div className="relative my-6 flex items-center justify-center">
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <div className="w-full border-t border-slate-200 dark:border-slate-800/80"></div>
      </div>
      <div className="relative flex justify-center text-xs font-semibold uppercase">
        <motion.span 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/80 dark:bg-slate-900/85 px-4 text-slate-400 dark:text-slate-500 backdrop-blur-sm rounded-full tracking-widest font-black py-0.5 border border-slate-100/50 dark:border-slate-800/50"
        >
          OR
        </motion.span>
      </div>
    </div>
  );
};

export default AuthDivider;
