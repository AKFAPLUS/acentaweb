import { Tour, Destination, BlogPost, Testimonial } from '../types';

export const TOURS: Tour[] = [
  {
    id: 1,
    title: 'Ege & Akdeniz Turu',
    image: 'https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    duration: '7 Gün',
    groupSize: '15 Kişi',
    date: 'Her Cumartesi',
    price: '4999'
  },
  // ... other tours
];

export const DESTINATIONS: Destination[] = [
  {
    id: 1,
    title: 'Kapadokya',
    image: 'https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    duration: '3 Gün',
    groupSize: '10 Kişi',
    date: 'Her Gün',
    price: '2999'
  },
  // ... other destinations
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Kapadokya'nın Gizli Kalmış Vadileri",
    excerpt: "Turistik rotaların dışında, keşfedilmeyi bekleyen muhteşem vadiler ve antik yerleşimler...",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?q=80&w=2070",
    date: "10 Mart 2024",
    category: "Yurtiçi",
    readTime: "5 dk",
    author: "Ahmet Yılmaz",
    location: "Nevşehir, Türkiye"
  },
  // ... other blog posts
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Ayşe Yılmaz',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    text: 'Harika bir deneyimdi! Organizasyon mükemmeldi ve rehberimiz çok bilgiliydi.',
    rating: 5
  },
  // ... other testimonials
];