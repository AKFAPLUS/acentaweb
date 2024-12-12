import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import { VisaService } from '../../types';

interface VisaCardProps {
  service: VisaService;
}

export default function VisaCard({ service }: VisaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg"
    >
      <div className="relative h-48">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold">{service.title}</h3>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4" />
            <span>{service.processingTime}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-6">{service.description}</p>
        
        <div className="space-y-3 mb-6">
          {service.requirements.map((requirement, index) => (
            <div key={index} className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-600">{requirement}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-sm text-gray-500">Başvuru Ücreti</div>
            <div className="text-xl font-bold text-purple-600">{service.price}₺</div>
          </div>
          <div className="flex items-center gap-2 text-purple-600">
            <FileText className="w-5 h-5" />
            <span className="font-medium">Detaylı Bilgi</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
        
        <Button
          variant="primary"
          className="w-full"
        >
          Hemen Başvur
        </Button>
      </div>
    </motion.div>
  );
}