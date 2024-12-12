import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Clock, MapPin, User } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "Kapadokya'nın Gizli Kalmış Vadileri",
    excerpt: "Turistik rotaların dışında, keşfedilmeyi bekleyen muhteşem vadiler ve antik yerleşimler... Yerel halkın misafirperverliği ve bölgenin eşsiz doğal güzellikleri ile unutulmaz bir deneyim sizi bekliyor.",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?q=80&w=2070",
    date: "10 Mart 2024",
    category: "Yurtiçi",
    readTime: "5 dk",
    author: "Ahmet Yılmaz",
    location: "Nevşehir, Türkiye"
  },
  {
    id: 2,
    title: "Toskana'da Şarap Rotası",
    excerpt: "İtalya'nın en ünlü şarap bölgesinde unutulmaz bir gastronomi deneyimi... Yüzyıllık şarap mahzenleri, enfes İtalyan mutfağı ve büyüleyici bağ evleri arasında keyifli bir yolculuğa hazır olun.",
    image: "https://images.unsplash.com/photo-1499678329028-101435549a4e?q=80&w=1000",
    date: "8 Mart 2024",
    category: "Yurtdışı",
    readTime: "4 dk",
    author: "Zeynep Kaya",
    location: "Toskana, İtalya"
  },
  {
    id: 3,
    title: "Ege'nin En Güzel Koyları",
    excerpt: "Masmavi denizi, tertemiz havası ve eşsiz doğasıyla Ege'nin saklı cennetleri... Tekne turları, deniz aktiviteleri ve muhteşem gün batımı manzaralarıyla unutulmaz bir yaz tatili deneyimi.",
    image: "https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?q=80&w=1000",
    date: "5 Mart 2024",
    category: "Gemi Turları",
    readTime: "6 dk",
    author: "Mehmet Demir",
    location: "Muğla, Türkiye"
  },
  {
    id: 4,
    title: "Paris'te Romantik Bir Hafta Sonu",
    excerpt: "Aşk şehrinde unutulmaz bir hafta sonu kaçamağı... Eyfel Kulesi'nden Seine Nehri'ne, Louvre Müzesi'nden Montmartre'ın dar sokaklarına kadar Paris'in en romantik rotaları.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073",
    date: "3 Mart 2024",
    category: "Yurtdışı",
    readTime: "7 dk",
    author: "Ayşe Yıldız",
    location: "Paris, Fransa"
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

export default function BlogPosts() {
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
          Blog & Seyahat Rehberi
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              className={`flex flex-col md:flex-row gap-8 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <motion.div 
                className="md:w-1/2 relative overflow-hidden rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[400px] object-cover hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
              
              <div className="md:w-1/2 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 hover:text-purple-600 transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {post.location}
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-700 transition-colors duration-300"
                  >
                    Devamını Oku
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}