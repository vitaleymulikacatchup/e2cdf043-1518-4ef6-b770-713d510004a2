import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Partners = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const partners = [
    {
      name: "Trek",
      logo: "https://bc.zp.ua/wp-content/uploads/2019/06/trek-logo.png"
    },
    {
      name: "Schwinn",
      logo: "https://bc.zp.ua/wp-content/uploads/2019/06/schwinn-logo.png"
    },
    {
      name: "Specialized",
      logo: "https://bc.zp.ua/wp-content/uploads/2019/06/specialized-logo.png"
    },
    {
      name: "Giant",
      logo: "https://bc.zp.ua/wp-content/uploads/2019/06/giant-logo.png"
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {shouldReduceMotion ? (
          <div className="text-center mb-12">
            <p className="text-gray-600 mb-8">Наші надійні партнери та постачальники якісних велосипедів</p>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0, 0.8)}
            className="text-center mb-12"
          >
            <p className="text-gray-600 mb-8">Наші надійні партнери та постачальники якісних велосипедів</p>
          </motion.div>
        )}
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner, index) => {
            if (shouldReduceMotion) {
              return (
                <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="h-12 md:h-16 object-contain"
                  />
                </div>
              );
            }

            return (
              <motion.div 
                key={index}
                {...fadeUpPreset(index * 0.1, 0.6)}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="h-12 md:h-16 object-contain"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Partners;