import { Product } from '@/lib/types';

const img = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const imgSlug = (id: number, slug: string, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}/${slug}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Royal Velvet Evening Gown',
    slug: 'royal-velvet-evening-gown',
    brand: 'ROKA Couture',
    category: 'dresses',
    price: 2499,
    oldPrice: 3299,
    currency: 'EGP',
    rating: 4.9,
    reviewCount: 218,
    images: [
      imgSlug(33366460, 'free-photo-of-elegant-woman-in-red-velvet-dress-smiling'),
      imgSlug(36707016, 'free-photo-of-elegant-woman-in-red-evening-dress'),
      imgSlug(39296295, 'free-photo-of-elegant-women-descending-stairs-in-stylish-dresses'),
    ],
    colors: ['#4a1d6e', '#0d0d0d', '#7d1d3f'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A breathtaking evening gown crafted from premium velvet with a flowing silhouette. Designed for the woman who commands the room.',
    details: [
      'Premium velvet fabric',
      'Floor-length silhouette',
      'Hidden back zipper',
      'Dry clean only',
      'Imported',
    ],
    inStock: true,
    stockCount: 12,
    tags: ['evening', 'luxury', 'velvet'],
    isBestSeller: true,
    isNewArrival: true,
    isOnOffer: true,
    isTrending: true,
    isFeatured: true,
    discount: 24,
  },
  {
    id: 'p2',
    name: 'Silk Abaya with Gold Embroidery',
    slug: 'silk-abaya-gold-embroidery',
    brand: 'ROKA Modest',
    category: 'abayas',
    price: 1899,
    oldPrice: 2299,
    currency: 'EGP',
    rating: 4.8,
    reviewCount: 156,
    images: [
      img(9880858),
      imgSlug(31049717, 'free-photo-of-elegant-woman-in-white-abaya-outdoors'),
      img(9881075),
    ],
    colors: ['#0d0d0d', '#1a1a2e', '#4a1d6e'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'An elegant silk abaya featuring intricate gold embroidery along the cuffs and front panel. A statement of refined modesty.',
    details: [
      '100% pure silk',
      'Hand-stitched gold embroidery',
      'Comes with matching hijab',
      'Loose flowing fit',
      'Machine wash cold',
    ],
    inStock: true,
    stockCount: 8,
    tags: ['abaya', 'modest', 'gold', 'silk'],
    isBestSeller: true,
    isOnOffer: true,
    isTrending: true,
    isFeatured: true,
    discount: 17,
  },
  {
    id: 'p3',
    name: 'Premium Chiffon Hijab Set',
    slug: 'premium-chiffon-hijab-set',
    brand: 'ROKA Essentials',
    category: 'hijabs',
    price: 349,
    oldPrice: 499,
    currency: 'EGP',
    rating: 4.7,
    reviewCount: 432,
    images: [
      imgSlug(29118560, 'free-photo-of-elegant-young-muslim-woman-in-traditional-attire'),
      imgSlug(35324620, 'free-photo-of-elegant-modest-fashion-portrait-outdoors'),
      img(9880858),
    ],
    colors: ['#4a1d6e', '#7d1d3f', '#0d0d0d', '#c9a96e', '#f5e6d3'],
    sizes: ['One Size'],
    description:
      'A set of three premium chiffon hijabs in versatile shades. Lightweight, breathable, and elegantly draped.',
    details: [
      'Set of 3 hijabs',
      'Premium chiffon',
      'Breathable & lightweight',
      '180cm x 70cm',
      'Hand wash recommended',
    ],
    inStock: true,
    stockCount: 45,
    tags: ['hijab', 'chiffon', 'set'],
    isBestSeller: true,
    isNewArrival: true,
    isOnOffer: true,
    discount: 30,
  },
  {
    id: 'p4',
    name: 'Designer Leather Handbag',
    slug: 'designer-leather-handbag',
    brand: 'ROKA Accessories',
    category: 'bags',
    price: 1599,
    oldPrice: 2199,
    currency: 'EGP',
    rating: 4.9,
    reviewCount: 187,
    images: [img(1152077), img(904350), img(1204474)],
    colors: ['#0d0d0d', '#4a1d6e', '#7d1d3f', '#c9a96e'],
    sizes: ['Standard'],
    description:
      'A structured leather handbag with gold-tone hardware and a detachable shoulder strap. Spacious elegance for everyday luxury.',
    details: [
      'Genuine leather',
      'Gold-tone hardware',
      'Detachable shoulder strap',
      'Interior zip pocket',
      'Dust bag included',
    ],
    inStock: true,
    stockCount: 15,
    tags: ['bag', 'leather', 'designer'],
    isBestSeller: true,
    isOnOffer: true,
    discount: 27,
  },
  {
    id: 'p5',
    name: 'Stiletto Heels — Rose Gold',
    slug: 'stiletto-heels-rose-gold',
    brand: 'ROKA Footwear',
    category: 'shoes',
    price: 899,
    oldPrice: 1299,
    currency: 'EGP',
    rating: 4.6,
    reviewCount: 98,
    images: [img(336372), img(1456707), img(336373)],
    colors: ['#c9a96e', '#0d0d0d', '#7d1d3f'],
    sizes: ['35', '36', '37', '38', '39', '40', '41'],
    description:
      'Elegant stiletto heels with a rose-gold finish and cushioned insole for all-day comfort. The perfect finishing touch.',
    details: [
      '10cm stiletto heel',
      'Cushioned insole',
      'Premium synthetic upper',
      'Non-slip sole',
      'Imported',
    ],
    inStock: true,
    stockCount: 22,
    tags: ['heels', 'stiletto', 'rose-gold'],
    isNewArrival: true,
    isOnOffer: true,
    discount: 31,
  },
  {
    id: 'p6',
    name: 'Luxury Matte Lipstick Collection',
    slug: 'luxury-matte-lipstick-collection',
    brand: 'ROKA Beauty',
    category: 'makeup',
    price: 599,
    oldPrice: 799,
    currency: 'EGP',
    rating: 4.8,
    reviewCount: 612,
    images: [
      imgSlug(34321279, 'free-photo-of-variety-of-colorful-lipsticks-in-close-up-view'),
      img(8990713),
      img(2536965),
    ],
    colors: ['#7d1d3f', '#4a1d6e', '#c9a96e', '#a04545'],
    sizes: ['Set of 6'],
    description:
      'A curated collection of six long-lasting matte lipsticks in rich, wearable shades. Original formula, never tested on animals.',
    details: [
      'Set of 6 shades',
      'Long-lasting matte finish',
      'Cruelty-free',
      'Enriched with vitamin E',
      'Made in France',
    ],
    inStock: true,
    stockCount: 60,
    tags: ['lipstick', 'matte', 'makeup', 'set'],
    isBestSeller: true,
    isNewArrival: true,
    isOnOffer: true,
    discount: 25,
  },
  {
    id: 'p7',
    name: '24K Gold Radiance Serum',
    slug: '24k-gold-radiance-serum',
    brand: 'ROKA Skincare',
    category: 'skincare',
    price: 749,
    oldPrice: 999,
    currency: 'EGP',
    rating: 4.9,
    reviewCount: 389,
    images: [img(3373736), img(3737578), img(3762876)],
    colors: ['30ml'],
    sizes: ['30ml', '50ml'],
    description:
      'A luxurious facial serum infused with 24K gold particles and hyaluronic acid for a radiant, youthful glow.',
    details: [
      'Infused with 24K gold',
      'Hyaluronic acid + vitamin C',
      'Suitable for all skin types',
      'Dermatologist tested',
      '30ml / 50ml options',
    ],
    inStock: true,
    stockCount: 38,
    tags: ['serum', 'gold', 'skincare', 'anti-aging'],
    isBestSeller: true,
    isNewArrival: true,
    isOnOffer: true,
    isTrending: true,
    isFeatured: true,
    discount: 25,
  },
  {
    id: 'p8',
    name: 'Oud Royal Eau de Parfum',
    slug: 'oud-royal-eau-de-parfum',
    brand: 'ROKA Parfums',
    category: 'perfumes',
    price: 1299,
    oldPrice: 1699,
    currency: 'EGP',
    rating: 4.9,
    reviewCount: 274,
    images: [img(965989), img(965988), img(264787)],
    colors: ['100ml'],
    sizes: ['50ml', '100ml'],
    description:
      'An opulent oud fragrance with notes of rose, saffron, and amber. Long-lasting and unforgettable.',
    details: [
      'Top: saffron, rose',
      'Heart: oud, jasmine',
      'Base: amber, musk, sandalwood',
      'Long-lasting projection',
      '100ml bottle',
    ],
    inStock: true,
    stockCount: 20,
    tags: ['perfume', 'oud', 'luxury', 'parfum'],
    isBestSeller: true,
    isOnOffer: true,
    isTrending: true,
    isFeatured: true,
    discount: 24,
  },
  {
    id: 'p9',
    name: 'Crystal Embellished Watch',
    slug: 'crystal-embellished-watch',
    brand: 'ROKA Timepieces',
    category: 'watches',
    price: 2199,
    oldPrice: 2899,
    currency: 'EGP',
    rating: 4.7,
    reviewCount: 76,
    images: [
      img(380782),
      imgSlug(39440048, 'free-photo-of-luxury-golden-watch-with-personalized-engraving'),
      img(1198507),
    ],
    colors: ['#c9a96e', '#0d0d0d', '#9a9a9a'],
    sizes: ['Standard'],
    description:
      'A stunning timepiece embellished with Swarovski crystals and a stainless steel band. Water resistant and undeniably elegant.',
    details: [
      'Swarovski crystal bezel',
      'Stainless steel band',
      '3ATM water resistant',
      'Japanese movement',
      '2-year warranty',
    ],
    inStock: true,
    stockCount: 9,
    tags: ['watch', 'crystal', 'luxury'],
    isNewArrival: true,
    isOnOffer: true,
    discount: 24,
  },
  {
    id: 'p10',
    name: 'Gold Layered Necklace Set',
    slug: 'gold-layered-necklace-set',
    brand: 'ROKA Accessories',
    category: 'accessories',
    price: 449,
    oldPrice: 599,
    currency: 'EGP',
    rating: 4.6,
    reviewCount: 154,
    images: [img(1191531), img(265906), img(9428811)],
    colors: ['#c9a96e', '#e8d4a8'],
    sizes: ['One Size'],
    description:
      'A set of three delicate gold-layered necklaces that can be worn together or separately. Tarnish resistant.',
    details: [
      'Set of 3 necklaces',
      '18K gold plated',
      'Tarnish resistant',
      'Hypoallergenic',
      'Adjustable lengths',
    ],
    inStock: true,
    stockCount: 33,
    tags: ['necklace', 'gold', 'jewelry', 'set'],
    isBestSeller: true,
    isOnOffer: true,
    discount: 25,
  },
  {
    id: 'p11',
    name: 'Lace Lingerie Set',
    slug: 'lace-lingerie-set',
    brand: 'ROKA Intimates',
    category: 'lingerie',
    price: 549,
    oldPrice: 749,
    currency: 'EGP',
    rating: 4.7,
    reviewCount: 121,
    images: [
      imgSlug(17825483, 'free-photo-of-a-brunette-woman-posing-in-a-lace-bralette'),
      img(6976075),
      img(7507083),
    ],
    colors: ['#7d1d3f', '#0d0d0d', '#4a1d6e'],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A delicate lace lingerie set with soft cups and adjustable straps. Designed for comfort and confidence.',
    details: [
      'Soft lace fabric',
      'Adjustable straps',
      'Wireless comfort',
      'Includes bra & panty',
      'Hand wash',
    ],
    inStock: true,
    stockCount: 28,
    tags: ['lingerie', 'lace', 'intimates'],
    isNewArrival: true,
    isOnOffer: true,
    discount: 27,
  },
  {
    id: 'p12',
    name: 'Argan Oil Hair Treatment',
    slug: 'argan-oil-hair-treatment',
    brand: 'ROKA Hair',
    category: 'hair-care',
    price: 299,
    oldPrice: 399,
    currency: 'EGP',
    rating: 4.8,
    reviewCount: 267,
    images: [img(3993449), img(3993450), img(3737578)],
    colors: ['100ml'],
    sizes: ['100ml', '200ml'],
    description:
      'A nourishing hair treatment with pure Moroccan argan oil. Repairs, hydrates, and adds brilliant shine.',
    details: [
      'Pure Moroccan argan oil',
      'Repairs split ends',
      'Adds shine & softness',
      'Sulfate & paraben free',
      'All hair types',
    ],
    inStock: true,
    stockCount: 50,
    tags: ['hair', 'argan', 'treatment'],
    isBestSeller: true,
    isOnOffer: true,
    discount: 25,
  },
  {
    id: 'p13',
    name: 'Floral Summer Maxi Dress',
    slug: 'floral-summer-maxi-dress',
    brand: 'ROKA Couture',
    category: 'dresses',
    price: 899,
    oldPrice: 1299,
    currency: 'EGP',
    rating: 4.5,
    reviewCount: 87,
    images: [
      img(1755428),
      img(2065200),
      imgSlug(36707016, 'free-photo-of-elegant-woman-in-red-evening-dress'),
    ],
    colors: ['#7d1d3f', '#4a1d6e', '#f5e6d3'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A breezy floral maxi dress perfect for summer occasions. Lightweight fabric with a flattering A-line silhouette.',
    details: ['Lightweight chiffon', 'Floral print', 'A-line silhouette', 'Machine washable', 'Imported'],
    inStock: true,
    stockCount: 30,
    tags: ['dress', 'summer', 'floral', 'maxi'],
    isNewArrival: true,
    isOnOffer: true,
    isTrending: true,
    discount: 31,
  },
  {
    id: 'p14',
    name: 'Khimar Prayer Set — Premium',
    slug: 'khimar-prayer-set-premium',
    brand: 'ROKA Modest',
    category: 'abayas',
    price: 649,
    oldPrice: 899,
    currency: 'EGP',
    rating: 4.8,
    reviewCount: 143,
    images: [
      imgSlug(31049717, 'free-photo-of-elegant-woman-in-white-abaya-outdoors'),
      img(9880858),
      imgSlug(29118560, 'free-photo-of-elegant-young-muslim-woman-in-traditional-attire'),
    ],
    colors: ['#0d0d0d', '#1a1a2e', '#4a1d6e'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A premium khimar prayer set crafted from soft, breathable fabric. Includes matching khimar and prayer dress.',
    details: ['Soft breathable fabric', 'Two-piece set', 'Full coverage', 'Loose comfortable fit', 'Machine washable'],
    inStock: true,
    stockCount: 25,
    tags: ['khimar', 'prayer', 'modest', 'set'],
    isBestSeller: true,
    isOnOffer: true,
    discount: 28,
  },
  {
    id: 'p15',
    name: 'Niqab — Soft Crepe Premium',
    slug: 'niqab-soft-crepe-premium',
    brand: 'ROKA Modest',
    category: 'abayas',
    price: 399,
    oldPrice: 549,
    currency: 'EGP',
    rating: 4.7,
    reviewCount: 96,
    images: [
      img(9881075),
      img(9880858),
      imgSlug(35324620, 'free-photo-of-elegant-modest-fashion-portrait-outdoors'),
    ],
    colors: ['#0d0d0d', '#1a1a2e'],
    sizes: ['One Size'],
    description:
      'A premium soft crepe niqab designed for comfort and elegance. Breathable fabric with an adjustable fit.',
    details: ['Soft crepe fabric', 'Adjustable fit', 'Breathable', 'One size fits most', 'Hand wash recommended'],
    inStock: true,
    stockCount: 40,
    tags: ['niqab', 'modest', 'crepe'],
    isNewArrival: true,
    isOnOffer: true,
    discount: 27,
  },
  {
    id: 'p16',
    name: 'Casual Cotton T-Shirt Dress',
    slug: 'casual-cotton-tshirt-dress',
    brand: 'ROKA Casual',
    category: 'fashion',
    price: 349,
    oldPrice: 499,
    currency: 'EGP',
    rating: 4.4,
    reviewCount: 112,
    images: [img(2065200), img(1755428), img(1488463)],
    colors: ['#f5e6d3', '#0d0d0d', '#4a1d6e', '#7d1d3f'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A comfortable cotton t-shirt dress for everyday wear. Relaxed fit with a round neckline.',
    details: ['100% cotton', 'Relaxed fit', 'Round neckline', 'Machine washable', 'Imported'],
    inStock: true,
    stockCount: 55,
    tags: ['casual', 'cotton', 'dress', 'everyday'],
    isNewArrival: true,
    isOnOffer: true,
    isTrending: true,
    discount: 30,
  },
  {
    id: 'p17',
    name: 'Satin Night Robe — Luxury',
    slug: 'satin-night-robe-luxury',
    brand: 'ROKA Home Wear',
    category: 'home-wear',
    price: 549,
    oldPrice: 749,
    currency: 'EGP',
    rating: 4.6,
    reviewCount: 78,
    images: [
      img(6976075),
      imgSlug(20377876, 'free-photo-of-woman-standing-in-black-pajama'),
      img(7507083),
    ],
    colors: ['#7d1d3f', '#4a1d6e', '#0d0d0d', '#c9a96e'],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A luxurious satin night robe with a tie waist and elegant sheen. Perfect for relaxing in style.',
    details: ['Premium satin', 'Tie waist', 'Two pockets', 'Knee length', 'Hand wash recommended'],
    inStock: true,
    stockCount: 20,
    tags: ['home-wear', 'satin', 'robe', 'night'],
    isNewArrival: true,
    isOnOffer: true,
    discount: 27,
  },
  {
    id: 'p18',
    name: 'Body Care Gift Set — Deluxe',
    slug: 'body-care-gift-set-deluxe',
    brand: 'ROKA Beauty',
    category: 'skincare',
    price: 699,
    oldPrice: 999,
    currency: 'EGP',
    rating: 4.8,
    reviewCount: 134,
    images: [img(3737578), img(3373736), img(3762876)],
    colors: ['Gift Set'],
    sizes: ['Standard'],
    description:
      'A deluxe body care gift set featuring body wash, lotion, scrub, and body mist. The perfect gift of self-care.',
    details: ['4-piece set', 'Body wash + lotion', 'Body scrub + mist', 'All skin types', 'Beautifully packaged'],
    inStock: true,
    stockCount: 35,
    tags: ['body-care', 'gift', 'set', 'skincare'],
    isBestSeller: true,
    isOnOffer: true,
    isFeatured: true,
    discount: 30,
  },
  {
    id: 'p19',
    name: 'White Musk Eau de Parfum',
    slug: 'white-musk-eau-de-parfum',
    brand: 'ROKA Parfums',
    category: 'perfumes',
    price: 899,
    oldPrice: 1199,
    currency: 'EGP',
    rating: 4.9,
    reviewCount: 201,
    images: [img(965988), img(965989), img(264787)],
    colors: ['50ml'],
    sizes: ['30ml', '50ml'],
    description:
      'A soft, sensual white musk fragrance with notes of vanilla, amber, and powdery florals. Long-lasting and intimate.',
    details: ['Top: bergamot, pink pepper', 'Heart: jasmine, rose', 'Base: white musk, vanilla, amber', 'Long-lasting', '50ml bottle'],
    inStock: true,
    stockCount: 28,
    tags: ['perfume', 'musk', 'white', 'parfum'],
    isBestSeller: true,
    isTrending: true,
    isOnOffer: true,
    discount: 25,
  },
  {
    id: 'p20',
    name: 'Professional Makeup Brush Set',
    slug: 'professional-makeup-brush-set',
    brand: 'ROKA Beauty',
    category: 'makeup',
    price: 449,
    oldPrice: 649,
    currency: 'EGP',
    rating: 4.7,
    reviewCount: 189,
    images: [
      imgSlug(22481931, 'free-photo-of-stack-of-makeup-brushes'),
      imgSlug(37575398, 'free-photo-of-colorful-makeup-brushes-with-pastel-bokeh-background'),
      img(2536965),
    ],
    colors: ['12 Piece'],
    sizes: ['12 Piece', '8 Piece'],
    description:
      'A professional-grade makeup brush set with soft synthetic bristles. Includes all essential brushes for a flawless look.',
    details: ['12 essential brushes', 'Soft synthetic bristles', 'Vegan & cruelty-free', 'Includes brush holder', 'Easy to clean'],
    inStock: true,
    stockCount: 42,
    tags: ['makeup', 'brushes', 'tools', 'set'],
    isNewArrival: true,
    isOnOffer: true,
    isTrending: true,
    discount: 31,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNewArrival);
}

export function getOffers(): Product[] {
  return products.filter((p) => p.isOnOffer);
}

export function getTrending(): Product[] {
  return products.filter((p) => p.isTrending);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getRecommended(product: Product, limit = 5): Product[] {
  return products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.tags.some((t) => product.tags.includes(t))))
    .slice(0, limit);
}

export function getTodaysDeals(limit = 5): Product[] {
  return products
    .filter((p) => p.isOnOffer && p.discount && p.discount >= 25)
    .sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0))
    .slice(0, limit);
}

export function searchProductsLocal(query: string, max = 20): Product[] {
  const term = query.toLowerCase().trim();
  if (!term) return [];
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.tags.some((t) => t.toLowerCase().includes(term)),
    )
    .slice(0, max);
}

export function getAllBrands(): string[] {
  return Array.from(new Set(products.map((p) => p.brand)));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
