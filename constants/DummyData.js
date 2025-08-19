export const categories = [
  {
    id: 1,
    name: 'Chicken',
    icon: '🍗',
    color: '#E53935',
    icon_name: '🍗',
  },
  {
    id: 2,
    name: 'Mutton',
    icon: '🥩',
    color: '#E53935',
    icon_name: '🥩',
  },
  {
    id: 3,
    name: 'Eggs',
    icon: '🥚',
    color: '#FFD700',
    icon_name: '🥚',
  },

];

export const bestSellers = [
  {
    id: 1,
    name: 'Chicken breast',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
    price: 230.00,
    originalPrice: 255.00,
    rating: 4.8,
    quantity: '500g',
    discount: '10% OFF',
    inCart: false,
    soldCount: 1250,
    category: 'Chicken',
  },
  {
    id: 2,
    name: 'Mutton Cubes',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    price: 480.00,
    originalPrice: 500.00,
    rating: 4.8,
    quantity: '500g',
    discount: '4% OFF',
    inCart: false,
    soldCount: 890,
    category: 'Mutton',
  },
  {
    id: 3,
    name: 'Fresh Eggs',
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
    price: 50.00,
    originalPrice: 60.00,
    rating: 4.7,
    quantity: '10 Eggs',
    discount: '17% OFF',
    inCart: false,
    soldCount: 2100,
    category: 'Eggs',
  },

  {
    id: 5,
    name: 'Chicken Wings',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
    price: 180.00,
    originalPrice: 200.00,
    rating: 4.5,
    quantity: '500g',
    discount: '10% OFF',
    inCart: false,
    soldCount: 980,
    category: 'Chicken',
  },
  {
    id: 6,
    name: 'Mutton Curry Cut',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    price: 520.00,
    originalPrice: 550.00,
    rating: 4.8,
    quantity: '500g',
    discount: '5% OFF',
    inCart: false,
    soldCount: 720,
    category: 'Mutton',
  },
];

export const bottomNavItems = [
  {
    id: 1,
    name: 'Home',
    icon: '🏠',
    active: true,
  },
  {
    id: 2,
    name: 'Category',
    icon: '📦',
    active: false,
  },
  {
    id: 3,
    name: 'Cart',
    icon: '🛒',
    active: false,
    badge: 3,
  },
  {
    id: 4,
    name: 'My orders',
    icon: '📋',
    active: false,
  },
  {
    id: 5,
    name: 'Profile',
    icon: '👤',
    active: false,
  },
];

export const deliveryAddress = {
  location: 'Machavaram, Keymart, 533261',
  icon: '📍',
};
