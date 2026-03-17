import React from 'react';
import { motion } from 'motion/react';

interface StorySectionProps {
  title: string;
  description: string;
  imageSeed: string;
  reverse?: boolean;
}

const StorySection: React.FC<StorySectionProps> = ({ title, description, imageSeed, reverse }) => {
  return (
    <section className="py-24 px-6 md:px-24">
      <div className={`max-w-7xl mx-auto flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
        {/* Image Card */}
        <motion.div 
          className="w-full md:w-1/2"
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-romantic-pink to-neon-pink rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-card overflow-hidden aspect-video md:aspect-square">
              <img 
                src={`https://picsum.photos/seed/${imageSeed}/800/800`} 
                alt={title}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-romantic-purple/80 to-transparent opacity-60" />
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div 
          className="w-full md:w-1/2 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-soft-gold neon-glow">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
            {description}
          </p>
          <div className="flex gap-4">
            <div className="h-1 w-12 bg-romantic-pink rounded-full" />
            <div className="h-1 w-4 bg-romantic-pink/50 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StorySection;
