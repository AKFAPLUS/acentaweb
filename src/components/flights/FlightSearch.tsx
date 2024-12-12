import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Calendar, Users } from 'lucide-react';
import Button from '../ui/Button';

export default function FlightSearch() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
      <div className="flex gap-4 mb-6">
        <Button variant="primary-outline" className="flex-1">Tek Yön</Button>
        <Button variant="primary" className="flex-1">Gidiş-Dönüş</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative">
          <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Nereden"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div className="relative">
          <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 rotate-90" />
          <input
            type="text"
            placeholder="Nereye"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="date"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div className="relative">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <select
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
          >
            <option value="">Yolcu Sayısı</option>
            <option value="1">1 Yolcu</option>
            <option value="2">2 Yolcu</option>
            <option value="3">3 Yolcu</option>
            <option value="4">4 Yolcu</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        <Button variant="primary" className="w-full">
          Uçuş Ara
        </Button>
      </div>
    </div>
  );
}