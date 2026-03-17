/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Sakura from './components/Sakura';
import Stars from './components/Stars';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import MemoryCards from './components/MemoryCards';
import LoveLetter from './components/LoveLetter';
import BirthdayWish from './components/BirthdayWish';
import MusicPlayer from './components/MusicPlayer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen font-sans selection:bg-romantic-pink selection:text-white">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-romantic-pink z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Background Elements */}
      <Stars />
      <Sakura />
      <MusicPlayer />

      {/* Main Content */}
      <main className="relative z-20">
        <Hero />
        
        <div className="space-y-0">
          <StorySection 
            title="Our Love Story"
            description="From the very first moment we met, I knew you were the one. Every chapter we've written together has been more beautiful than the last. You are my greatest adventure and my favorite story."
            imageSeed="love-story-anime"
          />
          
          <StorySection 
            title="Why You Are Special"
            description="It's not just the big things, but the way you smile, the way you care for everyone around you, and the way you make our house feel like a home. Your heart is pure gold, and I am the luckiest person to be by your side."
            imageSeed="special-anime"
            reverse
          />

          <MemoryCards />

          <StorySection 
            title="My Promise to You"
            description="I promise to always be your biggest supporter, to hold your hand through every storm, and to love you with everything I have. Today, tomorrow, and forever."
            imageSeed="promise-anime"
          />

          <LoveLetter />
          
          <BirthdayWish />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 text-center text-white/30 text-sm tracking-widest uppercase">
        <p>Made with Love for My Beautiful Wife</p>
        <p className="mt-2">© 2026 Eternal Love</p>
      </footer>
    </div>
  );
}
