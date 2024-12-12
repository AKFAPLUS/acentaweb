import { Tour } from '../types';

export const domesticTours: Tour[] = [
  {
    id: 1,
    title: 'Kapadokya Turu',
    image: 'https://images.unsplash.com/photo-1641128324972-af3212f0f6bd',
    description: 'Peri bacaları, yeraltı şehirleri ve sıcak hava balonlarıyla unutulmaz bir deneyim.',
    duration: '3 Gün',
    groupSize: '12 Kişi',
    startingDate: 'Her Gün',
    price: 2999,
    location: 'Nevşehir',
    category: 'Kültür Turu'
  },
  {
    id: 2,
    title: 'Ege Turu',
    image: 'https://images.unsplash.com/photo-1519451241324-20b4ea2c4220',
    description: 'Antik kentler, muhteşem plajlar ve eşsiz lezzetlerle dolu bir rota.',
    duration: '5 Gün',
    groupSize: '15 Kişi',
    startingDate: 'Her Cumartesi',
    price: 3499,
    location: 'İzmir - Muğla',
    category: 'Sahil Turu'
  },
  {
    id: 3,
    title: 'Karadeniz Yaylalar Turu',
    image: 'https://images.unsplash.com/photo-1542202229-7d93c33f5d07',
    description: 'Yemyeşil yaylalar, tarihi manastırlar ve benzersiz doğal güzellikler.',
    duration: '6 Gün',
    groupSize: '12 Kişi',
    startingDate: 'Her Pazar',
    price: 4299,
    location: 'Trabzon - Rize',
    category: 'Yayla Turu'
  }
];

export const internationalTours: Tour[] = [
  {
    id: 1,
    title: 'Paris & Amsterdam Turu',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
    description: "Avrupa'nın en romantik şehirleri ve tarihi atmosferiyle unutulmaz bir tur.",
    duration: '7 Gün',
    groupSize: '20 Kişi',
    startingDate: 'Her Cumartesi',
    price: 14999,
    location: 'Fransa - Hollanda',
    category: 'Kültür Turu'
  },
  {
    id: 2,
    title: 'İtalya Turu',
    image: 'https://images.unsplash.com/photo-1499678329028-101435549a4e',
    description: "Roma, Venedik ve Floransa'da tarihin ve sanatın izinde.",
    duration: '8 Gün',
    groupSize: '18 Kişi',
    startingDate: 'Her Çarşamba',
    price: 16999,
    location: 'İtalya',
    category: 'Kültür Turu'
  },
  {
    id: 3,
    title: 'Balkan Turu',
    image: 'https://images.unsplash.com/photo-1601462904263-f2fa0c851cb9',
    description: 'Beş ülke, sayısız kültür ve eşsiz lezzetler.',
    duration: '9 Gün',
    groupSize: '15 Kişi',
    startingDate: 'Her Pazartesi',
    price: 12999,
    location: 'Balkanlar',
    category: 'Kültür Turu'
  }
];

export const cruiseTours: Tour[] = [
  {
    id: 1,
    title: 'Yunan Adaları Gemi Turu',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19',
    description: "Santorini, Mykonos ve Rodos'un muhteşem manzaraları eşliğinde unutulmaz bir deniz yolculuğu.",
    duration: '7 Gün',
    groupSize: '2000 Yolcu',
    startingDate: 'Her Cumartesi',
    price: 19999,
    location: 'Yunan Adaları',
    category: 'Lüks Gemi Turu',
    ship: 'MSC Cruises'
  },
  {
    id: 2,
    title: 'Akdeniz Gemi Turu',
    image: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b',
    description: 'İspanya, Fransa ve İtalya kıyılarında muhteşem bir Akdeniz macerası.',
    duration: '10 Gün',
    groupSize: '2500 Yolcu',
    startingDate: 'Her Çarşamba',
    price: 24999,
    location: 'Batı Akdeniz',
    category: 'Lüks Gemi Turu',
    ship: 'Royal Caribbean'
  },
  {
    id: 3,
    title: 'Norveç Fiyortları Turu',
    image: 'https://images.unsplash.com/photo-1601059838837-2d4757e1c2e1',
    description: "Kuzey Avrupa'nın eşsiz fiyortları ve muhteşem doğal güzellikleri.",
    duration: '12 Gün',
    groupSize: '1800 Yolcu',
    startingDate: 'Her Pazartesi',
    price: 29999,
    location: 'Norveç',
    category: 'Lüks Gemi Turu',
    ship: 'Norwegian Cruise Line'
  }
];