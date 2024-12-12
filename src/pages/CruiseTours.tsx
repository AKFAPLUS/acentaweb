import React from 'react';
import PageHero from '../components/tours/PageHero';
import TourCard from '../components/tours/TourCard';
import { cruiseTours } from '../data/tours';

export default function CruiseTours() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Gemi Turları"
        subtitle="Lüks ve konforun denizle buluştuğu nokta"
        image="https://images.unsplash.com/photo-1599640842225-85d111c60e6b"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cruiseTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} showShip />
          ))}
        </div>
      </div>
    </div>
  );
}