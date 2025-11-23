
export type Language = 'es' | 'en' | 'no';

export interface Album {
  id: string;
  title: string;
  year: string;
  coverUrl: string;
  tracks: string[];
  spotifyLink: string;
  bandcampLink?: string; // Added Bandcamp link
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: 'music' | 'apparel' | 'instrument';
  externalLink?: string;
}

export interface MuseResponse {
  title: string;
  concept: string;
  lyrics: string;
  instrumentation: string;
}
