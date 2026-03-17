import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Heart } from 'lucide-react';

const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 flex flex-col items-center justify-center bg-gradient-to-b from-transparent to-black/30">
      <h2 className="text-3xl md:text-4xl font-display text-center mb-12 text-white/90 tracking-widest uppercase">
        A Letter For You
      </h2>
      
      <div className="relative w-full max-w-md aspect-[4/3] flex items-center justify-center cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0, rotateX: 90 }}
              className="relative w-64 h-48 bg-soft-gold rounded-lg shadow-2xl flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 border-8 border-romantic-pink/20" />
              <Mail className="w-16 h-16 text-romantic-purple" />
              <div className="absolute bottom-4 text-romantic-purple/60 font-display text-sm">Click to Open</div>
              <motion.div 
                className="absolute top-0 left-0 w-full h-full"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="absolute top-4 right-4 text-romantic-pink w-6 h-6 fill-current" />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ y: 100, opacity: 0, scale: 0.5 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              className="glass-card p-8 md:p-12 max-w-lg w-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-romantic-pink via-neon-pink to-romantic-pink" />
              <div className="space-y-6 text-white/90 font-light leading-relaxed">
                <p className="text-soft-gold font-display text-2xl">My Dearest Wife,</p>
                <p>
                  On this special day, I wanted to take a moment to tell you how much you mean to me. 
                  You are my best friend, my partner in every adventure, and the love of my life.
                </p>
                <p>
                  Every day with you feels like a beautiful dream I never want to wake up from. 
                  Your strength, your kindness, and your beautiful soul inspire me every single day.
                </p>
                <p>
                  Happy Birthday, my love. May this year be as bright and beautiful as you are.
                </p>
                <div className="pt-4 text-right">
                  <p className="text-soft-gold font-display text-xl">Forever Yours,</p>
                  <p className="text-romantic-pink font-bold">Your Husband!!!</p>
                </div>
              </div>
              
              {/* Sparkle Effects */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    animate={{
                      scale: [0, 1.5, 0],
                      opacity: [0, 1, 0],
                      x: [Math.random() * 400, Math.random() * 400],
                      y: [Math.random() * 400, Math.random() * 400],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default LoveLetter;
