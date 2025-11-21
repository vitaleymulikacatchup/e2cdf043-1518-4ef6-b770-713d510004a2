import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const AdditionalServices = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const services = [
    {
      title: "Екскурсійні",
      subtitle: "велотури",
      description: "Цікаві маршрути",
      icon: "🚴‍♂️"
    },
    {
      title: "Велосипеди",
      subtitle: "напрокат",
      description: "Мін-макс",
      icon: "🚲"
    },
    {
      title: "Фото",
      subtitle: "послуги",
      description: "Професійні фото для
соціальних мереж",
      icon: "📸"
    },
    {
      title: "Корпоративні",
      subtitle: "заходи",
      description: "Організація корпоративних
заходів",
      icon: "👥"
    }
  ];

  const ServiceCard = ({ service, index }) => {
    if (shouldReduceMotion) {
      return (
        <div className="card text-center hover:shadow-lg transition-shadow duration-300">
          <div className="text-4xl mb-4">{service.icon}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.title}</h3>
          <h4 className="text-lg font-semibold text-brand-green mb-3">{service.subtitle}</h4>
          <p className="text-gray-600 text-sm whitespace-pre-line">{service.description}</p>
        </div>
      );
    }

    return (
      <motion.div 
        {...fadeUpPreset(index * 0.1, 0.6)}
        className="card text-center hover:shadow-lg transition-shadow duration-300"
      >
        <div className="text-4xl mb-4">{service.icon}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.title}</h3>
        <h4 className="text-lg font-semibold text-brand-green mb-3">{service.subtitle}</h4>
        <p className="text-gray-600 text-sm whitespace-pre-line">{service.description}</p>
      </motion.div>
    );
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {shouldReduceMotion ? (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Додаткові послуги</h2>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0, 0.8)}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Додаткові послуги</h2>
          </motion.div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
        
        {shouldReduceMotion ? (
          <div className="text-center">
            <button className="btn-primary text-lg px-8 py-4">
              ЗАБРОНЮВАТИ
            </button>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0.4, 0.6)}
            className="text-center"
          >
            <button className="btn-primary text-lg px-8 py-4">
              ЗАБРОНЮВАТИ
            </button>
          </motion.div>
        )}
        
        {shouldReduceMotion ? (
          <div className="mt-16 bg-gray-50 p-8 rounded-lg text-center">
            <div className="max-w-md mx-auto">
              <p className="text-gray-600 mb-6">Залиште свої контактні дані і ми зв'яжемося з вами найближчим часом</p>
              <button className="btn-primary w-full">
                ЗАБРОНЮВАТИ
              </button>
            </div>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0.6, 0.8)}
            className="mt-16 bg-gray-50 p-8 rounded-lg text-center"
          >
            <div className="max-w-md mx-auto">
              <p className="text-gray-600 mb-6">Залиште свої контактні дані і ми зв'яжемося з вами найближчим часом</p>
              <button className="btn-primary w-full">
                ЗАБРОНЮВАТИ
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AdditionalServices;