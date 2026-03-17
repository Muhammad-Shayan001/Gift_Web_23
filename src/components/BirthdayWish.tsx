import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

const BirthdayWish = () => {
  useEffect(() => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24">
      {/* Fireworks Background Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 4, 6],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.8,
            }}
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${20 + Math.random() * 60}%`,
              width: '100px',
              height: '100px',
              background: `radial-gradient(circle, ${['#ff2d95', '#ff7eb9', '#f3e5ab'][i % 3]} 0%, transparent 70%)`,
              filter: 'blur(10px)',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="mb-12"
        >
          <div className="relative inline-block">
             <div className="absolute -inset-4 bg-romantic-pink blur-2xl opacity-30 animate-pulse" />
             <img 
              src="https://picsum.photos/seed/birthday-cake/400/400" 
              alt="Birthday Cake"
              className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-soft-gold shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-7xl font-display font-bold text-white neon-glow mb-8"
        >
          Happy Birthday <br />
          <span className="text-romantic-pink">My Love 🎂</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-xl md:text-2xl text-soft-gold font-light max-w-2xl mx-auto leading-relaxed"
        >
          May your day be filled with as much happiness as you bring into my life every single day. 
          You deserve all the magic in the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16"
        >
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-8 py-3 bg-romantic-pink/20 border border-romantic-pink hover:bg-romantic-pink hover:text-romantic-purple transition-all duration-300 rounded-full text-romantic-pink font-bold tracking-widest uppercase text-sm"
          >
            Relive the Story
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default BirthdayWish;
