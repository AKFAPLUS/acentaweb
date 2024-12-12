import React from 'react';
import { motion } from 'framer-motion';
import SearchBar from './SearchBar';

export default function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2070')"
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
      </motion.div>
      
      {/* Content with Stagger Animation */}
      <div className="relative container mx-auto px-4">
        <motion.div 
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Hayalinizdeki Tatili
            <motion.span 
              className="block bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500 text-transparent bg-clip-text"
              animate={{ 
                backgroundPosition: ["0%", "100%"],
                opacity: [0.8, 1] 
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              Keşfedin
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-200 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Unutulmaz deneyimler ve eşsiz destinasyonlar için doğru adrestesiniz. 
            Sizin için özenle seçilmiş rotalar ve özel fırsatlarla tanışın.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <SearchBar />
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 1.2,
          duration: 0.8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <span className="text-sm mb-2">Aşağı Kaydır</span>
        <div className="w-6 h-10 border-2 border-white rounded-full p-1">
          <motion.div 
            className="w-1.5 h-1.5 bg-white rounded-full mx-auto"
            animate={{ y: [0, 12, 0] }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}