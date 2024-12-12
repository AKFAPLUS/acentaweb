import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane } from 'lucide-react';
import Button from './ui/Button';
import { useScrollPosition } from '../hooks/useScrollPosition';
import LoginModal from './auth/LoginModal';
import RegisterModal from './auth/RegisterModal';

const navLinks = [
  { name: 'Yurtiçi Turlar', path: '/yurtici-turlar' },
  { name: 'Yurtdışı Turlar', path: '/yurtdisi-turlar' },
  { name: 'Gemi Turları', path: '/gemi-turlari' },
  { name: 'Oteller', path: '/oteller' },
  { name: 'Uçak Bileti', path: '/ucak-bileti' },
  { name: 'Vize İşlemleri', path: '/vize-islemleri' }
];

export default function Navbar() {
  const scrollPosition = useScrollPosition();
  const isScrolled = scrollPosition > 0;
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const location = useLocation();

  const handleSwitchToRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleSwitchToLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const isHomePage = location.pathname === '/';

  return (
    <>
      <nav 
        className={`
          fixed w-full z-50 
          transition-all duration-300
          ${isScrolled || !isHomePage
            ? 'bg-white/70 backdrop-blur-lg shadow-lg border-b border-white/10' 
            : 'bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
                <Plane className={`h-8 w-8 relative ${isScrolled || !isHomePage ? 'text-purple-600' : 'text-white'}`} />
              </div>
              <span className={`ml-2 text-xl font-extrabold bg-clip-text ${
                isScrolled || !isHomePage
                  ? 'text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500' 
                  : 'text-white'
              }`}>
                TravelDream
              </span>
            </Link>
            
            {/* Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    font-semibold transition-all duration-200 
                    hover:text-transparent hover:bg-clip-text 
                    hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-500 hover:to-orange-500 
                    ${isScrolled || !isHomePage
                      ? 'text-gray-700' 
                      : 'text-white hover:text-shadow-glow'
                    }
                    ${location.pathname === link.path ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500' : ''}
                  `}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button 
                variant={isScrolled || !isHomePage ? "primary-outline" : "outline"}
                className={`
                  ${isScrolled || !isHomePage
                    ? "text-gray-700 hover:text-white backdrop-blur-none" 
                    : "backdrop-blur-sm"
                  }
                `}
                onClick={() => setIsLoginOpen(true)}
              >
                Giriş Yap
              </Button>
              <Button 
                variant="primary"
                className={`
                  ${isScrolled || !isHomePage
                    ? "!bg-opacity-100 backdrop-blur-none" 
                    : "backdrop-blur-sm"
                  }
                `}
                onClick={() => setIsRegisterOpen(true)}
              >
                Üye Ol
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button className={`p-2 rounded-md ${
                isScrolled || !isHomePage ? 'text-purple-600 hover:text-pink-500' : 'text-white hover:text-pink-300'
              }`}>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu (hidden by default) */}
          <div className="hidden lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-3 py-2 text-base font-semibold text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-500 hover:to-orange-500 rounded-md"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Button 
                variant="primary-outline" 
                className="w-full mb-2"
                onClick={() => setIsLoginOpen(true)}
              >
                Giriş Yap
              </Button>
              <Button 
                variant="primary" 
                className="w-full"
                onClick={() => setIsRegisterOpen(true)}
              >
                Üye Ol
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={handleSwitchToRegister}
      />
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </>
  );
}