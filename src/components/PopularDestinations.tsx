import React from 'react';
import { Calendar, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const destinations = [
  {
    id: 1,
    title: 'Kapadokya',
    image: 'https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    duration: '3 Gün',
    groupSize: '10 Kişi',
    date: 'Her Gün',
    price: '2999'
  },
  {
    id: 2,
    title: 'Antalya',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    duration: '5 Gün',
    groupSize: '15 Kişi',
    date: 'Her Cumartesi',
    price: '3499'
  },
  {
    id: 3,
    title: 'İstanbul',
    image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    duration: '4 Gün',
    groupSize: '12 Kişi',
    date: 'Her Pazar',
    price: '2499'
  },
  {
    id: 4,
    title: 'Pamukkale',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80',
    duration: '2 Gün',
    groupSize: '8 Kişi',
    date: 'Her Perşembe',
    price: '1999'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function PopularDestinations() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2 
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Popüler Destinasyonlar
        </motion.h2>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {destinations.map((destination) => (
            <motion.div 
              key={destination.id} 
              variants={itemVariants}
              className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-500"
              whileHover={{ 
                y: -10,
                scale: 1.02,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                transition: { duration: 0.3 }
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img 
                  src={destination.image} 
                  alt={destination.title}
                  className="w-full h-full object-cover"
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.6 }
                  }}
                />
                <motion.div 
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-semibold text-purple-600"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 1)",
                  }}
                >
                  {destination.price}₺
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">{destination.title}</h3>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-2" />
                    {destination.duration}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-5 h-5 mr-2" />
                    {destination.groupSize}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-2" />
                    {destination.date}
                  </div>
                </div>
                <motion.button 
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg transition-all duration-300"
                  whileHover={{ 
                    scale: 1.02,
                    backgroundImage: 'linear-gradient(to right, #9333ea, #ec4899)',
                    boxShadow: '0 5px 15px rgba(147, 51, 234, 0.3)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Hemen Rezervasyon Yap
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}