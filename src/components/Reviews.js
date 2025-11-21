import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Reviews = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const reviews = [
    {
      image: "https://bc.zp.ua/wp-content/uploads/2019/06/review-1.jpg",
      text: "Чудовий сервіс! Велосипеди в відмінному стані, персонал дуже привітний та допоміжний. Обов'язково повернемося ще!",
      author: "Олександр М.",
      rating: 5
    },
    {
      image: "https://bc.zp.ua/wp-content/uploads/2019/06/review-2.jpg",
      text: "Прекрасна організація велотурів! Побачили багато цікавих місць Запоріжжя, які самостійно ніколи б не знайшли.",
      author: "Марина К.",
      rating: 5
    },
    {
      image: "https://bc.zp.ua/wp-content/uploads/2019/06/review-3.jpg",
      text: "Відмінні ціни та якість обслуговування. Велосипеди завжди чисті та справні. Рекомендую всім!",
      author: "Дмитро П.",
      rating: 5
    }
  ];

  const ReviewCard = ({ review, index }) => {
    if (shouldReduceMotion) {
      return (
        <div className="card text-center">
          <img 
            src={review.image} 
            alt={`Відгук ${review.author}`}
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
          <p className="text-gray-600 mb-4 italic">"{review.text}"</p>
          <div className="flex justify-center mb-2">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
            ))}
          </div>
          <p className="font-semibold text-gray-900">{review.author}</p>
        </div>
      );
    }

    return (
      <motion.div 
        {...fadeUpPreset(index * 0.1, 0.6)}
        className="card text-center"
      >
        <img 
          src={review.image} 
          alt={`Відгук ${review.author}`}
          className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
        />
        <p className="text-gray-600 mb-4 italic">"{review.text}"</p>
        <div className="flex justify-center mb-2">
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>
        <p className="font-semibold text-gray-900">{review.author}</p>
      </motion.div>
    );
  };

  return (
    <section id="reviews" className="section-padding bg-gray-50">
      <div className="container-custom">
        {shouldReduceMotion ? (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Відгуки</h2>
          </div>
        ) : (
          <motion.div 
            {...fadeUpPreset(0, 0.8)}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Відгуки</h2>
          </motion.div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;