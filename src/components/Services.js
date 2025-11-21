import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Settings, Heart, Zap, Users } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Services = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const services = [
    {
      icon: Settings,
      title: "Обслуговування ровера",
      description: "Професійне технічне обслуговування та ремонт велосипедів будь-якої складності. Наші майстри мають багаторічний досвід.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Heart,
      title: "Оформлення подарунків",
      description: "Створимо незабутній подарунок для ваших близьких. Подарункові сертифікати на прокат велосипедів та екскурсії.",
      color: "bg-pink-100 text-pink-600"
    },
    {
      icon: Zap,
      title: "Високий застосунок",
      description: "Сучасний мобільний застосунок для швидкого бронювання велосипедів, відстеження маршрутів та керування орендою.",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: Users,
      title: "Інструктаж та старт",
      description: "Детальний інструктаж з безпеки, підбір оптимального маршруту та супровід досвідченого інструктора.",
      color: "bg-green-100 text-green-600"
    }
  ];

  const ServiceCard = ({ service, index }) => {
    const Icon = service.icon;
    
    if (shouldReduceMotion) {
      return (
        <div className="card text-center hover:shadow-lg transition-shadow duration-300">
          <div className={`w-16 h-16 rounded-full ${service.color} flex items-center justify-center mx-auto mb-4`}>
            <Icon className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
          <p className="text-gray-600 leading-relaxed">{service.description}</p>
        </div>
      );
    }

    return (
      <motion.div 
        {...fadeUpPreset(index * 0.1, 0.6)}
        className="card text-center hover:shadow-lg transition-shadow duration-300"
      >
        <div className={`w-16 h-16 rounded-full ${service.color} flex items-center justify-center mx-auto mb-4`}>
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
        <p className="text-gray-600 leading-relaxed">{service.description}</p>
      </motion.div>
    );
  };

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        {shouldReduceMotion ? (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Послуги</h2>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0, 0.8)}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Послуги</h2>
          </motion.div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
        
        {shouldReduceMotion ? (
          <div className="text-center mt-12">
            <button className="btn-primary">
              ДЕТАЛЬНІШЕ
            </button>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0.4, 0.6)}
            className="text-center mt-12"
          >
            <button className="btn-primary">
              ДЕТАЛЬНІШЕ
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Services;