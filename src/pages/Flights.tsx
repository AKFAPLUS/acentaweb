import React from 'react';
import PageHero from '../components/tours/PageHero';
import FlightSearch from '../components/flights/FlightSearch';
import PopularRoutes from '../components/flights/PopularRoutes';

export default function Flights() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Uçak Bileti"
        subtitle="En uygun fiyatlarla yurt içi ve yurt dışı uçak biletleri"
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <FlightSearch />
        <PopularRoutes />
      </div>
    </div>
  );
}