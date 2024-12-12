import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Headphones, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Güvenli Ödeme',
    description: '256-bit SSL şifreleme ile güvenli ödeme işlemleri'
  },
  {
    icon: Clock,
    title: '7/24 Rezervasyon',
    description: 'İstediğiniz zaman online rezervasyon yapabilirsiniz'
  },
  {
    icon: Headphones,
    title: 'Müşteri Desteği',
    description: 'Uzman ekibimiz her zaman yanınızda'
  },
  {
    icon: CreditCard,
    title: 'Taksit İmkanı',
    description: 'Tüm kartlara 12 aya varan taksit seçenekleri'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function Features() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col items-center text-center p-6 rounded-xl hover:shadow-xl transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-100 to-pink-100 mb-4"
                whileHover={{ 
                  scale: 1.1,
                  rotate: 360,
                  transition: { duration: 0.6 }
                }}
              >
                <feature.icon className="w-8 h-8 text-purple-600" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}