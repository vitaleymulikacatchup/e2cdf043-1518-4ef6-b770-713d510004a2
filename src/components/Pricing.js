import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Pricing = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const plans = [
    {
      name: "Schwinn Tandem",
      price: "2 год/хвилина",
      duration: "2 год хвилина",
      features: [
        "Двомісний велосипед",
        "Шоломи включені",
        "Базовий інструктаж",
        "Карта маршрутів"
      ],
      popular: false
    },
    {
      name: "Schwinn S1",
      price: "1 год/хвилина",
      duration: "1 год хвилина",
      features: [
        "Одномісний велосипед",
        "Шолом включений",
        "Базовий інструктаж",
        "Карта маршрутів"
      ],
      popular: true
    },
    {
      name: "Nova Bi-1",
      price: "30 хвилин",
      duration: "30 хвилин",
      features: [
        "Легкий велосипед",
        "Шолом включений",
        "Швидкий старт",
        "Міські маршрути"
      ],
      popular: false
    }
  ];

  const PricingCard = ({ plan, index }) => {
    if (shouldReduceMotion) {
      return (
        <div className={`card relative ${plan.popular ? 'ring-2 ring-brand-green' : ''}`}>
          {plan.popular && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-brand-green text-white px-4 py-1 rounded-full text-sm font-medium">
                Популярний
              </span>
            </div>
          )}
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
            <div className="mb-4">
              <span className="text-3xl font-bold text-brand-green">{plan.price}</span>
            </div>
            <p className="text-gray-600 mb-6">{plan.duration}</p>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center">
                  <Check className="w-5 h-5 text-brand-green mr-2 flex-shrink-0" />
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
            <button className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}>
              ЗАБРОНЮВАТИ
            </button>
          </div>
        </div>
      );
    }

    return (
      <motion.div 
        {...fadeUpPreset(index * 0.1, 0.6)}
        className={`card relative ${plan.popular ? 'ring-2 ring-brand-green' : ''}`}
      >
        {plan.popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <span className="bg-brand-green text-white px-4 py-1 rounded-full text-sm font-medium">
              Популярний
            </span>
          </div>
        )}
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
          <div className="mb-4">
            <span className="text-3xl font-bold text-brand-green">{plan.price}</span>
          </div>
          <p className="text-gray-600 mb-6">{plan.duration}</p>
          <ul className="space-y-3 mb-8">
            {plan.features.map((feature, featureIndex) => (
              <li key={featureIndex} className="flex items-center">
                <Check className="w-5 h-5 text-brand-green mr-2 flex-shrink-0" />
                <span className="text-gray-600">{feature}</span>
              </li>
            ))}
          </ul>
          <button className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}>
            ЗАБРОНЮВАТИ
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container-custom">
        {shouldReduceMotion ? (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Прокатні велосипеди</h2>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0, 0.8)}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Прокатні велосипеди</h2>
          </motion.div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;