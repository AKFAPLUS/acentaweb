import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Clock, Anchor, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import { Tour } from '../../types';

interface TourCardProps {
  tour: Tour;
  showShip?: boolean;
}

export default function TourCard({ tour, showShip = false }: TourCardProps) {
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
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
          <span className="font-semibold text-purple-600">{tour.price}₺</span>
        </div>
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className="bg-purple-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
            {tour.category}
          </span>
          {showShip && tour.ship && (
            <span className="bg-blue-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
              <Anchor className="w-3 h-3" />
              {tour.ship}
            </span>
          )}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
          <MapPin className="w-4 h-4" />
          <span>{tour.location}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-2">{tour.title}</h3>
        <p className="text-gray-600 mb-4">{tour.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{tour.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4" />
            <span>{tour.groupSize}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{tour.startingDate}</span>
          </div>
        </div>
        
        <Button
          variant="primary"
          className="w-full"
        >
          <span className="flex items-center justify-center gap-2">
            Detaylı Bilgi
            <ArrowRight className="w-4 h-4" />
          </span>
        </Button>
      </div>
    </motion.div>
  );
}