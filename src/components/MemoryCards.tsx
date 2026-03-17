import React from 'react';
import { motion } from 'motion/react';

const memories = [
  {
    title: "The First Day",
    text: "I still remember the way the sun hit your eyes. It was the moment I knew my life had changed forever.",
    seed: "first-meet"
  },
  {
    title: "Our Adventures",
    text: "Every trip, every walk, every small moment with you is a treasure I hold close to my heart.",
    seed: "adventure"
  },
  {
    title: "The Laughter",
    text: "Your laugh is my favorite song. Thank you for filling our home with so much joy and light.",
    seed: "laugh"
  },
  {
    title: "Forever Together",
    text: "I promise to stand by you, to love you more each day, and to build a beautiful future together.",
    seed: "forever"
  }
];

const MemoryCards = () => {
  return (
    <section className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display text-center mb-16 text-white/90 tracking-widest uppercase">
          Beautiful Memories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {memories.map((memory, index) => (
            <MemoryCard 
              key={index} 
              title={memory.title}
              text={memory.text}
              seed={memory.seed}
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface MemoryCardProps {
  title: string;
  text: string;
  seed: string;
  index: number;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ title, text, seed, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group perspective-1000 h-80"
    >
      <div className="relative w-full h-full transition-transform duration-700 transform-style-3d group-hover:rotate-y-180 cursor-pointer">
        {/* Front */}
        <div className="absolute inset-0 backface-hidden glass-card overflow-hidden flex flex-col">
          <img 
            src={`https://picsum.photos/seed/${seed}/400/500`} 
            alt={title}
            className="w-full h-1/2 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="p-6 flex-grow flex items-center justify-center">
            <h3 className="text-xl font-display font-semibold text-soft-gold text-center">{title}</h3>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-romantic-pink to-transparent" />
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 glass-card p-8 flex flex-col items-center justify-center text-center bg-romantic-purple/90">
          <div className="mb-4 text-romantic-pink">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>
          <p className="text-white/90 italic leading-relaxed">"{text}"</p>
        </div>
      </div>
    </motion.div>
  );
};

export default MemoryCards;
