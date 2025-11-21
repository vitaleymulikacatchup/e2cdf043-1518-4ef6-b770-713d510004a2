import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 px-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-bold text-gray-900">ВЕЛО ЦЕНТР</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-brand-green transition-colors">Головна</a>
            <a href="#reviews" className="text-gray-700 hover:text-brand-green transition-colors">Відгуки</a>
            <a href="#services" className="text-gray-700 hover:text-brand-green transition-colors">Послуги</a>
            <a href="#pricing" className="text-gray-700 hover:text-brand-green transition-colors">Ціни</a>
            <a href="#contact" className="text-gray-700 hover:text-brand-green transition-colors">Контакти</a>
          </nav>
          
          <button 
            className="md:hidden p-2"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col space-y-4 p-4">
              <a href="#home" className="text-gray-700 hover:text-brand-green transition-colors">Головна</a>
              <a href="#reviews" className="text-gray-700 hover:text-brand-green transition-colors">Відгуки</a>
              <a href="#services" className="text-gray-700 hover:text-brand-green transition-colors">Послуги</a>
              <a href="#pricing" className="text-gray-700 hover:text-brand-green transition-colors">Ціни</a>
              <a href="#contact" className="text-gray-700 hover:text-brand-green transition-colors">Контакти</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;