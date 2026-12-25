import { Order } from '@/lib/types';

export const mockOrders: Order[] = [
  {
    id: 'RB482910',
    date: '2026-07-01',
    status: 'shipped',
    total: 2848,
    items: [
      {
        productId: 'p1',
        name: 'Royal Velvet Evening Gown',
        slug: 'royal-velvet-evening-gown',
        price: 2499,
        image: 'https://images.pexels.com/photos/33366460/pexels-photo-33366460/free-photo-of-elegant-woman-in-red-velvet-dress-smiling.jpeg?auto=compress&cs=tinysrgb&w=400',
        size: 'M',
        color: '#4a1d6e',
        quantity: 1,
      },
      {
        productId: 'p3',
        name: 'Premium Chiffon Hijab Set',
        slug: 'premium-chiffon-hijab-set',
        price: 349,
        image: 'https://images.pexels.com/photos/29118560/pexels-photo-29118560/free-photo-of-elegant-young-muslim-woman-in-traditional-attire.jpeg?auto=compress&cs=tinysrgb&w=400',
        quantity: 1,
      },
    ],
    trackingNumber: 'EGP-4829-1029',
    estimatedDelivery: '2026-07-06',
    address: 'Nasr City, Cairo, Egypt',
  },
  {
    id: 'RB482745',
    date: '2026-06-22',
    status: 'delivered',
    total: 1299,
    items: [
      {
        productId: 'p8',
        name: 'Oud Royal Eau de Parfum',
        slug: 'oud-royal-eau-de-parfum',
        price: 1299,
        image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
        size: '100ml',
        quantity: 1,
      },
    ],
    trackingNumber: 'EGP-4827-4521',
    estimatedDelivery: '2026-06-27',
    address: 'Nasr City, Cairo, Egypt',
  },
  {
    id: 'RB482512',
    date: '2026-06-10',
    status: 'delivered',
    total: 599,
    items: [
      {
        productId: 'p6',
        name: 'Luxury Matte Lipstick Collection',
        slug: 'luxury-matte-lipstick-collection',
        price: 599,
        image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=400',
        size: 'Set of 6',
        quantity: 1,
      },
    ],
    trackingNumber: 'EGP-4825-1287',
    estimatedDelivery: '2026-06-15',
    address: 'Nasr City, Cairo, Egypt',
  },
];

export const mockNotifications = [
  {
    id: 'n1',
    title: 'Order Shipped',
    body: 'Your order #RB482910 is on the way. Track it to see live updates.',
    date: '2026-07-02',
    read: false,
    type: 'order' as const,
  },
  {
    id: 'n2',
    title: '40% Off Selected Items',
    body: 'Limited time offer on premium perfumes and skincare. Shop now!',
    date: '2026-07-01',
    read: false,
    type: 'offer' as const,
  },
  {
    id: 'n3',
    title: 'New Arrivals Just Dropped',
    body: 'Discover our latest collection of evening gowns and abayas.',
    date: '2026-06-28',
    read: true,
    type: 'system' as const,
  },
  {
    id: 'n4',
    title: 'Order Delivered',
    body: 'Your order #RB482745 has been delivered. Enjoy!',
    date: '2026-06-27',
    read: true,
    type: 'order' as const,
  },
];
