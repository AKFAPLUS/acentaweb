export interface Tour {
  id: number;
  title: string;
  image: string;
  description: string;
  duration: string;
  groupSize: string;
  startingDate: string;
  price: number;
  location: string;
  category: string;
  ship?: string;
}

export interface Hotel {
  id: number;
  name: string;
  image: string;
  description: string;
  location: string;
  price: number;
  rating: number;
  amenities: string[];
}

export interface PopularRoute {
  id: number;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  duration: string;
  price: number;
}

export interface VisaService {
  id: number;
  title: string;
  image: string;
  description: string;
  processingTime: string;
  price: number;
  requirements: string[];
}