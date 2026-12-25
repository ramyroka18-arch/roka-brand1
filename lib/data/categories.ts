import { Category } from '@/lib/types';

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'Dresses',
    slug: 'dresses',
    icon: '👗',
    image:
      'https://images.pexels.com/photos/33366460/pexels-photo-33366460/free-photo-of-elegant-woman-in-red-velvet-dress-smiling.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Elegant dresses for every occasion',
    featured: true,
  },
  {
    id: 'c2',
    name: 'Fashion',
    slug: 'fashion',
    icon: '✨',
    image:
      'https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Trendy fashion for the modern woman',
    featured: true,
  },
  {
    id: 'c3',
    name: 'Abayas',
    slug: 'abayas',
    icon: '🧕',
    image:
      'https://images.pexels.com/photos/9880858/pexels-photo-9880858.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxury abayas & modest wear',
    featured: true,
  },
  {
    id: 'c4',
    name: 'Hijabs',
    slug: 'hijabs',
    icon: '🧣',
    image:
      'https://images.pexels.com/photos/29118560/pexels-photo-29118560/free-photo-of-elegant-young-muslim-woman-in-traditional-attire.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium hijabs & scarves',
    featured: true,
  },
  {
    id: 'c5',
    name: 'Bags',
    slug: 'bags',
    icon: '👜',
    image:
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Designer handbags & clutches',
    featured: true,
  },
  {
    id: 'c6',
    name: 'Shoes',
    slug: 'shoes',
    icon: '👠',
    image:
      'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Heels, flats & sneakers',
    featured: true,
  },
  {
    id: 'c7',
    name: 'Accessories',
    slug: 'accessories',
    icon: '💍',
    image:
      'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Jewelry & accessories',
  },
  {
    id: 'c8',
    name: 'Watches',
    slug: 'watches',
    icon: '⌚',
    image:
      'https://images.pexels.com/photos/380782/pexels-photo-380782.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxury timepieces',
  },
  {
    id: 'c9',
    name: 'Makeup',
    slug: 'makeup',
    icon: '💄',
    image:
      'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Original makeup & cosmetics',
    featured: true,
  },
  {
    id: 'c10',
    name: 'Skincare',
    slug: 'skincare',
    icon: '🧴',
    image:
      'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium skincare essentials',
    featured: true,
  },
  {
    id: 'c11',
    name: 'Perfumes',
    slug: 'perfumes',
    icon: '🌸',
    image:
      'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Original perfumes & musk',
    featured: true,
  },
  {
    id: 'c12',
    name: 'Lingerie',
    slug: 'lingerie',
    icon: '🩱',
    image:
      'https://images.pexels.com/photos/17825483/pexels-photo-17825483/free-photo-of-a-brunette-woman-posing-in-a-lace-bralette.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Intimate luxury',
  },
  {
    id: 'c13',
    name: 'Hair Care',
    slug: 'hair-care',
    icon: '💇‍♀️',
    image:
      'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Hair care & treatments',
  },
  {
    id: 'c14',
    name: 'Beauty Tools',
    slug: 'beauty-tools',
    icon: '🪞',
    image:
      'https://images.pexels.com/photos/22481931/pexels-photo-22481931/free-photo-of-stack-of-makeup-brushes.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Beauty tools & devices',
  },
  {
    id: 'c15',
    name: 'Gifts',
    slug: 'gifts',
    icon: '🎁',
    image:
      'https://images.pexels.com/photos/264787/pexels-photo-264787.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Curated gift sets',
  },
  {
    id: 'c16',
    name: 'Home Wear',
    slug: 'home-wear',
    icon: '🏠',
    image:
      'https://images.pexels.com/photos/6976075/pexels-photo-6976075.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Comfortable home wear',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
