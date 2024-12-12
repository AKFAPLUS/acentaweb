import React from 'react';
import PageHero from '../components/tours/PageHero';
import VisaCard from '../components/visa/VisaCard';
import { visaServices } from '../data/visa';

export default function VisaServices() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Vize İşlemleri"
        subtitle="Hızlı ve güvenilir vize başvuru hizmetleri"
        image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visaServices.map((service) => (
            <VisaCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
}