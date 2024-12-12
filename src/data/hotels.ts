import { Hotel } from '../types';

export const hotels: Hotel[] = [
  {
    id: 1,
    name: 'Hilton İstanbul Bosphorus',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    description: 'Boğaz manzaralı lüks odalar ve dünya standartlarında hizmet.',
    location: 'İstanbul',
    price: 2500,
    rating: 4.8,
    amenities: ['wifi', 'breakfast', 'parking', 'pool', 'spa']
  },
  {
    id: 2,
    name: 'Rixos Premium Belek',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
    description: 'Ultra her şey dahil konsepti ile mükemmel bir tatil deneyimi.',
    location: 'Antalya',
    price: 3500,
    rating: 4.9,
    amenities: ['wifi', 'breakfast', 'parking', 'beach', 'spa']
  },
  {
    id: 3,
    name: 'Swissotel Büyük Efes',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    description: 'İzmir körfezi manzaralı modern ve konforlu odalar.',
    location: 'İzmir',
    price: 1800,
    rating: 4.7,
    amenities: ['wifi', 'breakfast', 'parking', 'pool']
  }
];