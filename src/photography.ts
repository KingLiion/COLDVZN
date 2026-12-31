/// <reference types="vite/client" />
import { media } from './projects';

export type Photo = {
  source: string;
  preview: string;
  title: string;
  category?: string;
};

// The order of these two sets follows the compositions in gallery.css.
const originals = [
  ['dusk', 'New York at Dusk', 'Architecture'],
  ['photo11', 'Brooklyn Bridge', 'Architecture'],
  ['photo8', 'Golden Hour', 'Nature'],
  ['photo13', 'Subway Hamburg', 'Architecture'],
  ['photo4', 'Waterfall', 'Landscape'],
  ['photo15', 'Manhattan Bridge', 'Architecture'],
  ['photo10', 'Tower View', 'City'],
  ['photo2', 'Train Lines', 'Architecture'],
  ['photo16', 'Cherry Flowers', 'Nature'],

  ['photo9', 'SOS', 'City'],
  ['photo1', 'Magic Parc', 'Landscape'],
  ['skyline', 'New York Skyline', 'Architecture'],
  ['photo6', 'Bee', 'Nature'],
  ['photo3', 'Neroberg', 'Architecture'],
  ['photo7', 'Louvre', 'Architecture'],
  ['photo5', 'German Beach', 'Nature'],
  ['photo12', 'Bella', 'Portrait'],
  ['photo14', 'Manhattan', 'City'],
];

export const portfolioPhotos: Photo[] = originals.map(([name, title, category]) => ({
  source: media(name), preview: media(name + '-small'), title, category,
}));

const uploads = import.meta.glob<string>(
  './photography/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' }
);

const label = (name: string) => name.replace(/[-_]+/g, ' ').trim();

const additions: Photo[] = Object.entries(uploads)
  .sort(([a], [b]) => a.localeCompare(b, 'de', { numeric: true }))
  .map(([path, source]) => {
    const parts = path.slice('./photography/'.length).split('/');
    const title = label(parts.pop()!.replace(/\.[^.]+$/, ''));
    return { source, preview: source, title, category: parts.length ? label(parts[0]) : undefined };
  });

export const photos = [...portfolioPhotos, ...additions];
export const categories = [...new Set(photos.map(photo => photo.category).filter((value): value is string => !!value))].sort();
