const unsplash = (id, width = 900, height) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}${
    height ? `&h=${height}` : ''
  }&q=80`;

export const HERO_IMAGES = {
  cakes: unsplash('photo-1578985545062-69928b1d9587', 1200, 1500),
  pastries: unsplash('photo-1551024506-0bccd828d307', 1200, 1500),
  foods: unsplash('photo-1549931319-a545dcf3bc73', 1200, 1500),
  events: unsplash('photo-1511795409834-ef04bbd61622', 1200, 1500),
};

export const CATEGORY_IMAGES = {
  cakes: unsplash('photo-1488477181946-6428a0291777', 800, 700),
  pastries: unsplash('photo-1509440159596-0249088772ff', 800, 700),
  foods: unsplash('photo-1464305795204-6f5bbfc7fb81', 800, 700),
  drinks: unsplash('photo-1544145945-f90425340c7e', 800, 700),
  events: unsplash('photo-1505236858219-8359eb29e329', 1000, 700),
  training: unsplash('photo-1556910103-1c02745aae4d', 1000, 700),
};

const PRODUCT_IMAGE_POOLS = {
  Cakes: [
    unsplash('photo-1578985545062-69928b1d9587', 700, 600),
    unsplash('photo-1488477181946-6428a0291777', 700, 600),
    unsplash('photo-1565958011703-44f9829ba187', 700, 600),
  ],
  Pastries: [
    unsplash('photo-1551024506-0bccd828d307', 700, 600),
    unsplash('photo-1509440159596-0249088772ff', 700, 600),
    unsplash('photo-1499636136210-6f4ee915583e', 700, 600),
  ],
  'Small Chops': [
    unsplash('photo-1499636136210-6f4ee915583e', 700, 600),
    unsplash('photo-1464305795204-6f5bbfc7fb81', 700, 600),
  ],
  Foods: [
    unsplash('photo-1549931319-a545dcf3bc73', 700, 600),
    unsplash('photo-1517248135467-4c7edcad34c4', 700, 600),
    unsplash('photo-1464305795204-6f5bbfc7fb81', 700, 600),
  ],
  Drinks: [
    unsplash('photo-1544145945-f90425340c7e', 700, 600),
    unsplash('photo-1505252585461-04db1eb84625', 700, 600),
  ],
  Events: [
    unsplash('photo-1511795409834-ef04bbd61622', 700, 600),
    unsplash('photo-1505236858219-8359eb29e329', 700, 600),
  ],
  Training: [
    unsplash('photo-1577219491135-ce391730fb2c', 700, 600),
    unsplash('photo-1556910103-1c02745aae4d', 700, 600),
  ],
};

export const PAST_WORKS_IMAGES = [
  { src: unsplash('photo-1578985545062-69928b1d9587', 700, 700), title: 'Signature Celebration Cake', tag: 'Cakes' },
  { src: unsplash('photo-1488477181946-6428a0291777', 700, 700), title: 'Custom Layer Cake', tag: 'Cakes' },
  { src: unsplash('photo-1551024506-0bccd828d307', 700, 700), title: 'Pastry Tray', tag: 'Pastries' },
  { src: unsplash('photo-1499636136210-6f4ee915583e', 700, 700), title: 'Small Chops Platter', tag: 'Small Chops' },
  { src: unsplash('photo-1549931319-a545dcf3bc73', 700, 700), title: 'Party Jollof Spread', tag: 'Foods' },
  { src: unsplash('photo-1517248135467-4c7edcad34c4', 700, 700), title: 'Outdoor Catering', tag: 'Foods' },
  { src: unsplash('photo-1511795409834-ef04bbd61622', 700, 700), title: 'Event Dessert Table', tag: 'Events' },
  { src: unsplash('photo-1505236858219-8359eb29e329', 700, 700), title: 'Celebration Setup', tag: 'Events' },
];

export function getProductImage(item) {
  const pool = PRODUCT_IMAGE_POOLS[item.category] || PRODUCT_IMAGE_POOLS.Cakes;
  const key = item.id || item.name || '';
  const hash = [...key].reduce((total, char) => total + char.charCodeAt(0), 0);
  return pool[hash % pool.length];
}
