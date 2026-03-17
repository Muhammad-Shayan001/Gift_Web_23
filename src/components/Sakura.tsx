import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const Sakura = () => {
  const [petals, setPetals] = useState<{ id: number; left: string; delay: string; duration: string; size: string }[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${10 + Math.random() * 10}s`,
      size: `${5 + Math.random() * 10}px`,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="sakura-petal"
          initial={{ top: '-10%', left: petal.left, rotate: 0 }}
          animate={{
            top: '110%',
            left: `calc(${petal.left} + ${Math.random() * 20 - 10}%)`,
            rotate: 360,
          }}
          transition={{
            duration: parseFloat(petal.duration),
            repeat: Infinity,
            delay: parseFloat(petal.delay),
            ease: 'linear',
          }}
          style={{
            width: petal.size,
            height: petal.size,
          }}
        />
      ))}
    </div>
  );
};

export default Sakura;
