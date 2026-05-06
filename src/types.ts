export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: 'skincare' | 'haircare';
  price?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  rating: number;
}
