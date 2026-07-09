"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <span className="absolute h-28 w-28 rounded-full border border-line" />
            <span className="absolute h-20 w-20 rounded-full border border-brand-blue/40 animate-orbit" />
            <span className="absolute h-20 w-20 rounded-full">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-blue shadow-glow" />
            </span>
            <span className="h-3 w-3 rounded-full bg-white" />
          </div>
          <motion.p
            className="mt-6 text-sm tracking-[0.3em] text-muted/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            ÓRBITA STARLINK
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
