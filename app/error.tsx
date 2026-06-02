'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Captured App-Level Exception:', error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="flex max-w-md flex-col items-center rounded-3xl border border-red-500/10 bg-neutral-900/40 p-8 backdrop-blur-xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 mb-4">
          <AlertOctagon className="h-6 w-6" />
        </div>

        <h2 className="text-xl font-bold text-neutral-200">
          Something went wrong
        </h2>
        
        <p className="mt-2 text-sm text-neutral-400">
          We couldn't load your dashboard data right now. This usually happens due to a temporary network drop or connection timeout.
        </p>

        <code className="mt-4 rounded-lg bg-black/40 px-3 py-1.5 text-xs font-mono text-red-400/80 border border-white/5 max-w-full truncate">
          {error.message || "DATABASE_CONNECT_RESET"}
        </code>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => reset()}
          className="mt-6 flex items-center gap-2 rounded-xl bg-neutral-800 border border-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Try Again</span>
        </motion.button>
      </motion.div>
    </div>
  );
}