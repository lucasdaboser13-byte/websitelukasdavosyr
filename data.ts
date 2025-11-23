
import { Album, Product } from './types';

// ==========================================
// CONFIGURACIÓN DE IMÁGENES Y DATOS
// ==========================================

export const IMAGES = {
  hero: {
    // IMPORTANTE: Aquí va TU FOTO. 
    // Como no puedo guardar el archivo que subiste, por favor:
    // 1. Sube tu foto a https://imgbb.com/ o similar.
    // 2. Pega el enlace directo aquí abajo reemplazando el que hay.
    background: 'https://images.unsplash.com/photo-1506269085878-5c33174ee529?q=80&w=1920&auto=format&fit=crop', 
  },
  general: {
    // Esta es la imagen del bosque místico para el resto de la página
    forest: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1920&auto=format&fit=crop',
  },
  textures: {
    wood: 'https://www.transparenttextures.com/patterns/wood-pattern.png',
    stardust: 'https://www.transparenttextures.com/patterns/stardust.png',
    cubes: 'https://www.transparenttextures.com/patterns/cubes.png'
  }
};

// 2. TUS ÁLBUMES (12 Espacios)
export const ALBUMS: Album[] = [
  {
    id: '1',
    title: 'Ecos del Norte',
    year: '2023',
    coverUrl: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=500&auto=format&fit=crop',
    tracks: ['Bosque Ancestral', 'Runa de Poder', 'Viento del Invierto', 'Danza Celta'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/album/ecos-del-norte' // Pon el link específico del disco
  },
  {
    id: '2',
    title: 'Leyendas Olvidadas',
    year: '2022',
    coverUrl: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?q=80&w=500&auto=format&fit=crop',
    tracks: ['El Bardo', 'Batalla en el Valle', 'Susurros', 'Fuego y Acero'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '3',
    title: 'Fantasía Medieval',
    year: '2021',
    coverUrl: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=500&auto=format&fit=crop',
    tracks: ['Reino de Hadas', 'Espada del Rey', 'Noche de Taberna', 'Viaje Final'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '4',
    title: 'Album 4 (Editar)',
    year: '2020',
    coverUrl: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '5',
    title: 'Album 5 (Editar)',
    year: '2019',
    coverUrl: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '6',
    title: 'Album 6 (Editar)',
    year: '2018',
    coverUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '7',
    title: 'Album 7 (Editar)',
    year: '2017',
    coverUrl: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '8',
    title: 'Album 8 (Editar)',
    year: '2016',
    coverUrl: 'https://images.unsplash.com/photo-1446776899648-aa78eefe8ed0?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '9',
    title: 'Album 9 (Editar)',
    year: '2015',
    coverUrl: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '10',
    title: 'Album 10 (Editar)',
    year: '2014',
    coverUrl: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '11',
    title: 'Album 11 (Editar)',
    year: '2013',
    coverUrl: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
  {
    id: '12',
    title: 'Album 12 (Editar)',
    year: '2012',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=500&auto=format&fit=crop',
    tracks: ['Pista 1', 'Pista 2', 'Pista 3'],
    spotifyLink: 'https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl',
    bandcampLink: 'https://lukasdavosyr.bandcamp.com/'
  },
];

// 3. TUS PRODUCTOS (TIENDA/BANDCAMP)
export const PRODUCTS: Product[] = [
  {
    id: 'bc1',
    name: 'Discografía Digital Completa',
    price: 25.00,
    description: 'Toda mi colección de obras musicales en alta calidad (FLAC/MP3).',
    category: 'music',
    imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 'bc2',
    name: 'Ecos del Norte (Digital Album)',
    price: 7.00,
    description: 'Álbum digital. Incluye pistas bonus exclusivas.',
    category: 'music',
    imageUrl: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 'bc3',
    name: 'Leyendas Olvidadas (CD Físico)',
    price: 15.00,
    description: 'Edición limitada en Digipak con arte extendido.',
    category: 'music',
    imageUrl: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 'bc4',
    name: 'Partituras y Tabs (PDF)',
    price: 10.00,
    description: 'Libro digital con las partituras de mis canciones más populares.',
    category: 'apparel', 
    imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384ebd?q=80&w=500&auto=format&fit=crop',
  }
];
