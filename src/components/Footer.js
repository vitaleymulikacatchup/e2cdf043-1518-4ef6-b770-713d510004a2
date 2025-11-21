import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-4">Контакти</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-center space-x-2">
              <Phone className="w-5 h-5 text-brand-green" />
              <span>+38 (061) 123-45-67</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Mail className="w-5 h-5 text-brand-green" />
              <span>info@bc.zp.ua</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <MapPin className="w-5 h-5 text-brand-green" />
              <span>м. Запоріжжя, вул. Центральна, 1</span>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">
            <Instagram className="w-6 h-6" />
          </a>
        </div>
        
        <div className="text-center text-gray-400 text-sm border-t border-gray-800 pt-8">
          <p>Підключіться з нами!</p>
          <p className="mt-2">&copy; 2024 Вело Центр Запоріжжя. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;