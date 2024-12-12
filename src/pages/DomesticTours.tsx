import React from 'react';
import PageHero from '../components/tours/PageHero';
import TourCard from '../components/tours/TourCard';
import { domesticTours } from '../data/tours';

export default function DomesticTours() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Yurtiçi Turlar"
        subtitle="Türkiye'nin eşsiz güzelliklerini keşfedin"
        image="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domesticTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </div>
  );
}