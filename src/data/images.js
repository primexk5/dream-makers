const asset = (path) => `/images/${path}`;

const CAKE_IMAGES = [
  asset('cakes/cake1.jpg'),
  asset('cakes/cake2.jpg'),
  asset('cakes/cake3.jpg'),
  asset('cakes/cake4.jpg'),
  asset('cakes/cake5.jpg'),
  asset('cakes/cake6.jpg'),
  asset('cakes/cake7.jpg'),
  asset('cakes/cake9.jpg'),
  asset('cakes/cake10.jpg'),
];

const PASTRY_IMAGES = [
  asset('pastries/doughnuts.jpg'),
  asset('pastries/trays.jpg'),
  asset('pastries/bons.jpg'),
  asset('pastries/meatpie.jpg'),
  asset('pastries/fishroll.jpg'),
  asset('pastries/minipies.jpg'),
];

const FOOD_IMAGES = [
  asset('foods/friedrice.jpg'),
  asset('foods/rice1.jpg'),
  asset('foods/rice2.jpg'),
  asset('foods/plantain.jpg'),
  asset('foods/chickenmeat.jpg'),
  asset('foods/shawarma.jpg'),
];

const DRINK_IMAGES = [
  asset('drinks/juice.jpg'),
  asset('drinks/pitchers.jpg'),
  asset('drinks/orange.jpg'),
  asset('drinks/lime.jpg'),
];

const EVENT_IMAGES = [
  asset('events/dessert-table.jpg'),
  asset('events/buffet.jpg'),
  asset('events/banquet.jpg'),
];

export const HERO_IMAGES = {
  cakes: CAKE_IMAGES[8],
  pastries: PASTRY_IMAGES[0],
  foods: FOOD_IMAGES[0],
  events: EVENT_IMAGES[0],
};

export const CATEGORY_IMAGES = {
  cakes: CAKE_IMAGES[0],
  pastries: PASTRY_IMAGES[1],
  foods: FOOD_IMAGES[0],
  drinks: DRINK_IMAGES[1],
  events: EVENT_IMAGES[0],
  training: asset('training/students.jpg'),
};

const PRODUCT_IMAGE_POOLS = {
  Cakes: CAKE_IMAGES,
  Pastries: PASTRY_IMAGES,
  'Small Chops': [
    PASTRY_IMAGES[3],
    PASTRY_IMAGES[4],
    PASTRY_IMAGES[5],
    FOOD_IMAGES[4],
  ],
  Foods: FOOD_IMAGES,
  Drinks: DRINK_IMAGES,
  Events: EVENT_IMAGES,
  Training: [asset('training/students.jpg'), asset('certification.jpg')],
};

export const OWNER_STORY_IMAGES = {
  owner: asset('owner.jpg'),
  certification: asset('certification.jpg'),
};

export const PAST_WORKS_IMAGES = [
  { src: CAKE_IMAGES[8], title: 'Signature Celebration Cake', tag: 'Cakes' },
  { src: CAKE_IMAGES[1], title: 'Custom Layer Cake', tag: 'Cakes' },
  { src: PASTRY_IMAGES[0], title: 'Pastry Tray', tag: 'Pastries' },
  { src: PASTRY_IMAGES[3], title: 'Small Chops Platter', tag: 'Small Chops' },
  { src: FOOD_IMAGES[0], title: 'Party Jollof Spread', tag: 'Foods' },
  { src: FOOD_IMAGES[4], title: 'Chicken & Plantain Spread', tag: 'Foods' },
  { src: EVENT_IMAGES[0], title: 'Event Dessert Table', tag: 'Events' },
  { src: EVENT_IMAGES[2], title: 'Celebration Setup', tag: 'Events' },
];

const PRODUCT_IMAGE_BY_ID = {
  'luxury-wedding-cakes': CAKE_IMAGES[0],
  'signature-fruit-cake': CAKE_IMAGES[2],
  'velvet-red-cake': CAKE_IMAGES[1],
  'decadent-chocolate-cake': CAKE_IMAGES[3],
  'strawberry-vanilla-delight': CAKE_IMAGES[4],
  'sculpted-themed-cakes': CAKE_IMAGES[5],
  'golden-crust-meat-pies': PASTRY_IMAGES[3],
  'doughnuts-cinnamon-rolls': PASTRY_IMAGES[0],
  'chinchin-puff-bonse': PASTRY_IMAGES[2],
  'small-chops-finger-foods': PASTRY_IMAGES[1],
  'freshly-baked-pizza': PASTRY_IMAGES[4],
  'crunchy-seasoned-popcorn': PASTRY_IMAGES[5],
  'classic-jollof-fried-rice': FOOD_IMAGES[0],
  'signature-shawarma-wraps': FOOD_IMAGES[5],
  'bulk-party-food-catering': FOOD_IMAGES[1],
  'zobo-natural-juices': DRINK_IMAGES[0],
  'homemade-yoghurt-icecream': DRINK_IMAGES[1],
  'wedding-birthday-experiences': EVENT_IMAGES[0],
  'corporate-private-catering': EVENT_IMAGES[1],
  'cake-artistry-vocational': asset('training/students.jpg'),
  'pastry-confectionery-training': CAKE_IMAGES[6],
  'culinary-food-beverage-training': FOOD_IMAGES[2],
  'safety-professional-competencies': asset('certification.jpg'),
};

export function getProductImage(item) {
  if (item?.id && PRODUCT_IMAGE_BY_ID[item.id]) {
    return PRODUCT_IMAGE_BY_ID[item.id];
  }
  const pool = PRODUCT_IMAGE_POOLS[item.category] || PRODUCT_IMAGE_POOLS.Cakes;
  const key = item.id || item.name || '';
  const hash = [...key].reduce((total, char) => total + char.charCodeAt(0), 0);
  return pool[hash % pool.length];
}
