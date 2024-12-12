import React from 'react';
import { motion } from 'framer-motion';
import { Plane, ArrowRight } from 'lucide-react';
import { popularRoutes } from '../../data/flights';

export default function PopularRoutes() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Popüler Uçuş Rotaları</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularRoutes.map((route) => (
          <motion.div
            key={route.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Plane className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold">{route.from}</div>
                  <div className="text-sm text-gray-500">{route.fromCode}</div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
              <div className="text-right">
                <div className="font-semibold">{route.to}</div>
                <div className="text-sm text-gray-500">{route.toCode}</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">{route.duration}</div>
              <div className="text-lg font-bold text-purple-600">{route.price}₺</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}