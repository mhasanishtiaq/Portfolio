import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 350);
          }, 150);
          return 100;
        }
        return prev + Math.random() * 28 + 10;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-[#09090b] flex flex-col items-center justify-center"
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ambient glow */}
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-indigo-600/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-blue-600/8 rounded-full blur-[120px]" />

          {/* Logo / Name */}
          <motion.div
            className="relative mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {/* Glow circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-indigo-500/15 blur-2xl" />
            </div>

            {/* Monogram */}
            <div className="relative w-20 h-20 rounded-2xl glass flex items-center justify-center border border-indigo-500/25 shadow-[0_0_25px_rgba(99,102,241,0.2)]">
              <span className="font-display font-bold text-3xl text-gradient">MH</span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="font-display font-bold text-2xl text-white mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Muhammad Hasan
          </motion.h1>

          <motion.p
            className="text-gray-500 text-sm mb-10 tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Full Stack Developer
          </motion.p>

          {/* Progress bar */}
          <motion.div
            className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </motion.div>

          <motion.p
            className="text-gray-600 text-xs mt-3 tabular-nums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
