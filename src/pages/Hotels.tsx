import React from 'react';
import PageHero from '../components/tours/PageHero';
import HotelCard from '../components/hotels/HotelCard';
import { hotels } from '../data/hotels';

export default function Hotels() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Oteller"
        subtitle="En iyi fiyat garantisi ile konforlu konaklama seçenekleri"
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </div>
  );
}