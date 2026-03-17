import React from 'react';
import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image - Anime Style */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-110"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/seed/anime-romance/1920/1080?blur=1")',
          filter: 'brightness(0.6) contrast(1.1)'
        }}
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 z-1 bg-gradient-to-b from-transparent via-romantic-purple/40 to-romantic-purple" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white neon-glow mb-6 tracking-tighter">
            Happy Birthday <br />
            <span className="text-romantic-pink">My Beautiful Wife</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-xl md:text-2xl text-soft-gold font-light tracking-widest uppercase"
        >
          <TypewriterText text="You are the most special person in my life." />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="mt-12"
        >
          <div className="animate-bounce text-white/50">
            <p className="text-sm uppercase tracking-widest mb-2">Scroll for our story</p>
            <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TypewriterText = ({ text }: { text: string }) => {
  return (
    <motion.span>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.1,
            delay: 1.5 + index * 0.05,
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default Hero;
