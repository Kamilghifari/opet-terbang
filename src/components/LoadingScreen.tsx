import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
    >
      <div className="relative w-64 h-64">
        {/* Animasi Lottie dari Link Kamu */}
        <DotLottieReact
          src="https://lottie.host/cdf6a50f-ce10-4c8d-9a85-024dcb218e5d/oDcr8B7Wsw.lottie"
          loop
          autoplay
        />
        
        {/* Efek Glow di belakang animasi */}
        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse" />
      </div>

      {/* Teks Loading Animasi */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <h2 className="text-xl font-display font-bold tracking-[0.3em] uppercase text-primary">
          Loading
        </h2>
        <p className="text-muted-foreground text-sm mt-2 italic">
          Menyiapkan portofolio Kamil...
        </p>
      </motion.div>
    </motion.div>
  );
}