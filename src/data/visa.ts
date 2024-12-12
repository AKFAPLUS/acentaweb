import { VisaService } from '../types';

export const visaServices: VisaService[] = [
  {
    id: 1,
    title: 'Schengen Vizesi',
    image: 'https://images.unsplash.com/photo-1552751753-0fc84ae5b6c8',
    description: 'Avrupa seyahatleriniz için hızlı ve güvenilir Schengen vize başvuru hizmeti.',
    processingTime: '15-20 gün',
    price: 2500,
    requirements: [
      'Geçerli pasaport',
      'Banka hesap dökümü',
      'Otel rezervasyonu',
      'Uçak bileti rezervasyonu',
      'Seyahat sigortası'
    ]
  },
  {
    id: 2,
    title: 'Amerika Vizesi',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c',
    description: 'Amerika seyahatleriniz için profesyonel vize danışmanlık hizmeti.',
    processingTime: '30-45 gün',
    price: 3500,
    requirements: [
      'Geçerli pasaport',
      'DS-160 formu',
      'Banka hesap dökümü',
      'İş/öğrenci belgesi',
      'Vergi levhası'
    ]
  },
  {
    id: 3,
    title: 'Dubai Vizesi',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
    description: 'Dubai seyahatleriniz için hızlı ve kolay vize başvuru süreci.',
    processingTime: '3-5 gün',
    price: 1500,
    requirements: [
      'Geçerli pasaport',
      'Fotoğraf',
      'Uçak bileti rezervasyonu',
      'Otel rezervasyonu'
    ]
  }
];