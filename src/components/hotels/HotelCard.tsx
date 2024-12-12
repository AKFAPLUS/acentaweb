import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Users, Wifi, Coffee, Car } from 'lucide-react';
import Button from '../ui/Button';
import { Hotel } from '../../types';

interface HotelCardProps {
  hotel: Hotel;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg"
    >
      <div className="relative h-64">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
          <span className="font-semibold text-purple-600">{hotel.price}₺</span>
          <span className="text-sm text-gray-500">/gece</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{hotel.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="font-semibold">{hotel.rating}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2">{hotel.name}</h3>
        <p className="text-gray-600 mb-4">{hotel.description}</p>
        
        <div className="flex flex-wrap gap-3 mb-6">
          {hotel.amenities.includes('wifi') && (
            <div className="flex items-center gap-1 text-gray-600 text-sm">
              <Wifi className="w-4 h-4" />
              <span>Ücretsiz WiFi</span>
            </div>
          )}
          {hotel.amenities.includes('breakfast') && (
            <div className="flex items-center gap-1 text-gray-600 text-sm">
              <Coffee className="w-4 h-4" />
              <span>Kahvaltı Dahil</span>
            </div>
          )}
          {hotel.amenities.includes('parking') && (
            <div className="flex items-center gap-1 text-gray-600 text-sm">
              <Car className="w-4 h-4" />
              <span>Ücretsiz Otopark</span>
            </div>
          )}
        </div>
        
        <Button
          variant="primary"
          className="w-full"
        >
          Rezervasyon Yap
        </Button>
      </div>
    </motion.div>
  );
}