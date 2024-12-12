import React from 'react';
import PageHero from '../components/tours/PageHero';
import TourCard from '../components/tours/TourCard';
import { internationalTours } from '../data/tours';

export default function InternationalTours() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Yurtdışı Turlar"
        subtitle="Dünyayı keşfetmenin en keyifli yolu"
        image="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {internationalTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </div>
  );
}