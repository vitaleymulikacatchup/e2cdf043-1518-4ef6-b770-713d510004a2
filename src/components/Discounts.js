import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Discounts = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const discounts = [
    {
      title: "Прокат на 3 дні",
      subtitle: "Заощадьте 40%",
      discount: "-40%",
      color: "bg-red-50 border-red-200"
    },
    {
      title: "Екскурсія + велосипед",
      subtitle: "Комбінований пакет",
      discount: "-40%",
      color: "bg-blue-50 border-blue-200"
    },
    {
      title: "Групові поїздки",
      subtitle: "Від 5 осіб",
      discount: "-15%",
      color: "bg-green-50 border-green-200"
    },
    {
      title: "Відвідини на УЗД",
      subtitle: "Спеціальна пропозиція",
      discount: "-10%",
      color: "bg-purple-50 border-purple-200"
    },
    {
      title: "Пенсіонери та школи",
      subtitle: "Соціальна знижка",
      discount: "-5%",
      color: "bg-yellow-50 border-yellow-200"
    }
  ];

  const DiscountCard = ({ discount, index }) => {
    if (shouldReduceMotion) {
      return (
        <div className={`card ${discount.color} text-center`}>
          <h3 className="font-semibold text-gray-900 mb-2">{discount.title}</h3>
          <p className="text-gray-600 text-sm mb-3">{discount.subtitle}</p>
          <div className="text-2xl font-bold text-red-600">{discount.discount}</div>
        </div>
      );
    }

    return (
      <motion.div 
        {...fadeUpPreset(index * 0.1, 0.6)}
        className={`card ${discount.color} text-center`}
      >
        <h3 className="font-semibold text-gray-900 mb-2">{discount.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{discount.subtitle}</p>
        <div className="text-2xl font-bold text-red-600">{discount.discount}</div>
      </motion.div>
    );
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {shouldReduceMotion ? (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Знижки є!</h2>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0, 0.8)}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Знижки є!</h2>
          </motion.div>
        )}
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {discounts.map((discount, index) => (
            <DiscountCard key={index} discount={discount} index={index} />
          ))}
        </div>
        
        {shouldReduceMotion ? (
          <div className="bg-brand-green text-white p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">Знижка -10% всім...</h3>
            <p className="mb-6">Отримайте додаткову знижку при бронюванні онлайн</p>
            <button className="bg-white text-brand-green font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              ЗАБРОНЮВАТИ
            </button>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0.3, 0.8)}
            className="bg-brand-green text-white p-8 rounded-lg text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Знижка -10% всім...</h3>
            <p className="mb-6">Отримайте додаткову знижку при бронюванні онлайн</p>
            <button className="bg-white text-brand-green font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              ЗАБРОНЮВАТИ
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Discounts;