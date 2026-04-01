import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface OnboardingOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingOverlay: React.FC<OnboardingOverlayProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] bg-bg flex flex-col items-center justify-center p-6 text-center"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-18 h-18 rounded-full bg-gradient-to-br from-accent to-accent2 flex items-center justify-center shadow-lg mb-8"
          >
            <div className="w-8 h-8 border-4 border-white rotate-45" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text mb-4"
          >
            Welcome to NexusAI 👋
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-text2 max-w-[480px] mb-10 leading-relaxed"
          >
            Think of this as your personal guide to the world of AI. We'll help you find exactly what you need, one simple step at a time.
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={onClose}
            className="bg-accent text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-accent2 hover:-translate-y-1 transition-all flex items-center gap-2 cursor-pointer"
          >
            Let's get started <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
