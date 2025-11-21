import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <section id="home" className="hero-bg min-h-screen flex items-center justify-center text-center">
        <div className="container-custom px-4">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-8">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-shadow">
              ВЕЛО ЦЕНТР
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 text-shadow">
              ЗАПОРІЖЖЯ
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              ЗАБРОНЮВАТИ
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      {...fadeUpPreset(0.1, 0.8)}
      id="home" 
      className="hero-bg min-h-screen flex items-center justify-center text-center"
    >
      <div className="container-custom px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            {...fadeUpPreset(0.2, 0.6)}
            className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </motion.div>
          <motion.h1 
            {...fadeUpPreset(0.3, 0.8)}
            className="text-5xl md:text-6xl font-bold text-white mb-4 text-shadow"
          >
            ВЕЛО ЦЕНТР
          </motion.h1>
          <motion.p 
            {...fadeUpPreset(0.4, 0.6)}
            className="text-xl md:text-2xl text-white mb-8 text-shadow"
          >
            ЗАПОРІЖЖЯ
          </motion.p>
          <motion.button 
            {...fadeUpPreset(0.5, 0.6)}
            className="btn-primary text-lg px-8 py-4"
          >
            ЗАБРОНЮВАТИ
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;