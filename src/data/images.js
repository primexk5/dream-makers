const asset = (path) => `/images/${path}`;

const CAKE_IMAGES = [
  asset('cakes/cake-royal-200k.jpg'),
  asset('cakes/cake-gold-70th-80k.jpg'),
  asset('cakes/cake-tuxedo-45k.jpg'),
  asset('cakes/cake-floral-30k.jpg'),
  asset('cakes/cake-purple-15k.jpg'),
  asset('cakes/cake-teal-15k.jpg'),
  asset('cakes/cake-pink-15k.jpg'),
  asset('cakes/cake-blue-drip-15k.jpg'),
  asset('cakes/cake-blush-floral.jpg'),
];

const PASTRY_IMAGES = [
  asset('pastries/meat-pies.jpg'),
  asset('pastries/doughnuts-fresh.jpg'),
  asset('pastries/small-chops-platter.jpg'),
  asset('pastries/samosa-platter.jpg'),
  asset('pastries/spring-rolls.jpg'),
  asset('pastries/bread-loaf.jpg'),
  asset('pastries/bread-rolls.jpg'),
  asset('pastries/cookies.jpg'),
  asset('pastries/meat-pie-closeup.jpg'),
  asset('pastries/meat-pies-pack.jpg'),
  asset('pastries/small-chops-trays.jpg'),
  asset('pastries/doughnuts-pack.jpg'),
  asset('pastries/fruit-tart.jpg'),
  asset('pastries/samosa.jpg'),
  asset('pastries/pastry-collage.jpg'),
];

const FOOD_IMAGES = [
  asset('foods/jollof-rice-chicken.jpg'),
  asset('foods/fried-rice-party.jpg'),
  asset('foods/vegetable-soup-with-fish.jpg'),
  asset('foods/pounded-yam-egusi-fish.jpg'),
  asset('foods/party-rice-trays.jpg'),
  asset('foods/peppered-meat.jpg'),
  asset('foods/pepper-soup-fish.jpg'),
  asset('foods/shrimp-noodles.jpg'),
  asset('foods/grilled-turkey-skewers.jpg'),
  asset('foods/roast-chicken.jpg'),
  asset('foods/jollof-rice-fish.jpg'),
  asset('events/catering-trays.jpg'),
  asset('foods/soup-bowls-spread.jpg'),
  asset('foods/fried-chicken-tray.jpg'),
  asset('foods/fried-rice-closeup.jpg'),
];

const DRINK_IMAGES = [
  asset('drinks/juice.jpg'),
  asset('drinks/pitchers.jpg'),
  asset('drinks/orange.jpg'),
  asset('drinks/lime.jpg'),
];

const EVENT_IMAGES = [
  asset('events/catering-trays.jpg'),
  asset('events/serving-guests.jpg'),
  asset('events/party-rice-tray.jpg'),
];

export const HERO_IMAGES = {
  cakes: CAKE_IMAGES[0],
  pastries: PASTRY_IMAGES[2],
  foods: FOOD_IMAGES[0],
  events: EVENT_IMAGES[0],
};

export const CATEGORY_IMAGES = {
  cakes: CAKE_IMAGES[0],
  pastries: PASTRY_IMAGES[2],
  foods: FOOD_IMAGES[0],
  drinks: DRINK_IMAGES[1],
  events: EVENT_IMAGES[0],
  training: asset('training/graduation-group.jpg'),
};

const PRODUCT_IMAGE_POOLS = {
  Cakes: CAKE_IMAGES,
  Pastries: PASTRY_IMAGES,
  'Small Chops': [
    asset('pastries/small-chops-platter.jpg'),
    asset('pastries/small-chops-trays.jpg'),
    asset('pastries/samosa-platter.jpg'),
    asset('pastries/spring-rolls.jpg'),
  ],
  Foods: FOOD_IMAGES,
  Drinks: DRINK_IMAGES,
  Events: EVENT_IMAGES,
  Training: [
    asset('training/students.jpg'),
    asset('training/graduation-collage.jpg'),
    asset('certification.jpg'),
  ],
};

export const OWNER_STORY_IMAGES = {
  owner: asset('owner.jpg'),
  certification: asset('certification.jpg'),
};

export const PAST_WORKS_IMAGES = [
  { src: CAKE_IMAGES[0], title: 'Royal Red & Gold Celebration Cake', tag: 'Cakes' },
  { src: CAKE_IMAGES[1], title: 'Golden 70th Birthday Cake', tag: 'Cakes' },
  { src: CAKE_IMAGES[5], title: 'Teal Rosette Birthday Cake', tag: 'Cakes' },
  { src: CAKE_IMAGES[8], title: 'Blush Floral Celebration Cake', tag: 'Cakes' },
  { src: asset('training/graduation-group.jpg'), title: 'Training Graduation Day', tag: 'Training' },
  { src: PASTRY_IMAGES[8], title: 'Golden Meat Pie', tag: 'Pastries' },
  { src: PASTRY_IMAGES[2], title: 'Small Chops Platter', tag: 'Small Chops' },
  { src: PASTRY_IMAGES[1], title: 'Fresh Ring Doughnuts', tag: 'Pastries' },
  { src: PASTRY_IMAGES[5], title: 'Fresh Baked Bread', tag: 'Pastries' },
  { src: PASTRY_IMAGES[3], title: 'Samosa Platter', tag: 'Small Chops' },
  { src: FOOD_IMAGES[0], title: 'Party Jollof & Chicken', tag: 'Foods' },
  { src: FOOD_IMAGES[2], title: 'Vegetable Soup & Fish', tag: 'Foods' },
  { src: FOOD_IMAGES[3], title: 'Pounded Yam & Egusi', tag: 'Foods' },
  { src: FOOD_IMAGES[4], title: 'Party Rice Trays', tag: 'Catering' },
  { src: FOOD_IMAGES[5], title: 'Peppered Meat', tag: 'Foods' },
  { src: FOOD_IMAGES[8], title: 'Grilled Turkey Skewers', tag: 'Foods' },
  { src: EVENT_IMAGES[0], title: 'Event Catering Trays', tag: 'Events' },
  { src: EVENT_IMAGES[1], title: 'Serving Guests', tag: 'Events' },
  { src: asset('training/graduation-collage.jpg'), title: 'Training & Graduation', tag: 'Training' },
];

const PRODUCT_IMAGE_BY_ID = {
  'royal-red-gold-celebration-cake': CAKE_IMAGES[0],
  'blush-floral-celebration-cake': CAKE_IMAGES[8],
  'golden-70th-birthday-cake': CAKE_IMAGES[1],
  'tuxedo-birthday-cake': CAKE_IMAGES[2],
  'floral-ruffle-birthday-cake': CAKE_IMAGES[3],
  'purple-rosette-birthday-cake': CAKE_IMAGES[4],
  'teal-rosette-birthday-cake': CAKE_IMAGES[5],
  'pink-ombre-birthday-cake': CAKE_IMAGES[6],
  'blue-drip-birthday-cake': CAKE_IMAGES[7],
  'golden-crust-meat-pies': PASTRY_IMAGES[0],
  'doughnuts-cinnamon-rolls': PASTRY_IMAGES[1],
  'chinchin-puff-bonse': PASTRY_IMAGES[2],
  'small-chops-finger-foods': PASTRY_IMAGES[10],
  'freshly-baked-pizza': asset('pastries/fishroll.jpg'),
  'crunchy-seasoned-popcorn': asset('pastries/bons.jpg'),
  'fresh-bread-rolls': asset('pastries/bread-loaf.jpg'),
  'cookies-fruit-tarts': asset('pastries/cookies.jpg'),
  'classic-jollof-fried-rice': FOOD_IMAGES[0],
  'egusi-soup-pounded-yam': asset('foods/pounded-yam-egusi-fish.jpg'),
  'peppered-meat-grills': asset('foods/peppered-meat.jpg'),
  'shrimp-noodles-stirfry': asset('foods/shrimp-noodles.jpg'),
  'signature-shawarma-wraps': asset('foods/shawarma.jpg'),
  'party-rice-trays-stews': asset('foods/party-rice-trays.jpg'),
  'bulk-party-food-catering': asset('foods/catering-spread.jpg'),
  'zobo-natural-juices': DRINK_IMAGES[0],
  'homemade-yoghurt-icecream': DRINK_IMAGES[1],
  'wedding-birthday-experiences': EVENT_IMAGES[0],
  'corporate-private-catering': EVENT_IMAGES[2],
  'cake-artistry-vocational': asset('training/graduation-group.jpg'),
  'pastry-confectionery-training': asset('training/ingredients-spread-1.jpg'),
  'culinary-food-beverage-training': asset('training/stove-practice-1.jpg'),
  'safety-professional-competencies': asset('certification.jpg'),
};

export const CATEGORY_GALLERIES = {
  foods: [
    { src: asset('foods/jollof-rice-chicken.jpg'), title: 'Party Jollof & Chicken' },
    { src: asset('foods/fried-rice-closeup.jpg'), title: 'Fried Rice' },
    { src: asset('foods/fried-rice-party.jpg'), title: 'Party Fried Rice' },
    { src: asset('foods/jollof-rice-fish.jpg'), title: 'Jollof Rice & Fish' },
    { src: asset('foods/rice-plantain-chicken.jpg'), title: 'Rice, Plantain & Chicken' },
    { src: asset('foods/vegetable-soup-with-fish.jpg'), title: 'Vegetable Soup & Fish' },
    { src: asset('foods/pounded-yam-egusi-fish.jpg'), title: 'Pounded Yam & Egusi' },
    { src: asset('foods/pepper-soup-fish.jpg'), title: 'Fish Pepper Soup' },
    { src: asset('foods/vegetable-soup-egusi.jpg'), title: 'Vegetable Soup' },
    { src: asset('foods/peppered-meat.jpg'), title: 'Peppered Meat' },
    { src: asset('foods/grilled-turkey-skewers.jpg'), title: 'Grilled Turkey Skewers' },
    { src: asset('foods/fried-chicken-tray.jpg'), title: 'Fried Chicken Tray' },
    { src: asset('foods/peppered-seafood.jpg'), title: 'Peppered Seafood' },
    { src: asset('foods/roast-chicken.jpg'), title: 'Roast Chicken' },
    { src: asset('foods/shrimp-noodles.jpg'), title: 'Shrimp Noodles' },
    { src: asset('foods/stir-fry-pasta.jpg'), title: 'Stir-Fry Pasta' },
    { src: asset('foods/party-rice-trays.jpg'), title: 'Party Rice Trays' },
    { src: asset('events/catering-trays.jpg'), title: 'Party Rice & Salad Trays' },
    { src: asset('foods/soup-bowls-spread.jpg'), title: 'Soup Bowls Spread' },
    { src: asset('foods/rice-bowls-spread.jpg'), title: 'Rice Bowls Spread' },
    { src: asset('foods/catering-spread.jpg'), title: 'Catering Spread' },
    { src: asset('foods/jollof-rice-chicken-stew.jpg'), title: 'Jollof Rice & Chicken Stew' },
    { src: asset('foods/jollof-rice-stew-closeup.jpg'), title: 'Jollof Rice & Stew' },
    { src: asset('foods/jollof-pack.jpg'), title: 'Jollof Party Pack' },
    { src: asset('foods/yam-egg-sauce.jpg'), title: 'Yam & Egg Sauce' },
    { src: asset('foods/pounded-yam-vegetable-soup.jpg'), title: 'Pounded Yam & Vegetable Soup' },
    { src: asset('foods/vegetable-soup-fish.jpg'), title: 'Vegetable Soup & Fish' },
    { src: asset('foods/pepper-soup-fish-2.jpg'), title: 'Pepper Soup' },
    { src: asset('foods/rice-fish-moi-moi.jpg'), title: 'Rice, Fish & Moi Moi' },
    { src: asset('foods/sauteed-vegetables.jpg'), title: 'Sauteed Vegetables' },
    { src: asset('foods/mixed-vegetables.jpg'), title: 'Mixed Vegetables' },
    { src: asset('foods/swallow-egusi-pots.jpg'), title: 'Swallow & Egusi Soup' },
    { src: asset('foods/jollof-rice-plantain-chicken.jpg'), title: 'Jollof Rice, Plantain & Chicken' },
  ],
  pastries: [
    { src: asset('pastries/meat-pies.jpg'), title: 'Golden Meat Pies' },
    { src: asset('pastries/meat-pie-closeup.jpg'), title: 'Meat Pie Close-Up' },
    { src: asset('pastries/meat-pies-pack.jpg'), title: 'Meat Pies Pack' },
    { src: asset('pastries/samosa-platter.jpg'), title: 'Samosa Platter' },
    { src: asset('pastries/spring-rolls.jpg'), title: 'Spring Rolls' },
    { src: asset('pastries/small-chops-platter.jpg'), title: 'Small Chops Platter' },
    { src: asset('pastries/small-chops-trays.jpg'), title: 'Small Chops Trays' },
    { src: asset('pastries/doughnuts-fresh.jpg'), title: 'Fresh Doughnuts' },
    { src: asset('pastries/doughnuts-pack.jpg'), title: 'Doughnuts Pack' },
    { src: asset('pastries/bread-loaf.jpg'), title: 'Fresh Baked Bread' },
    { src: asset('pastries/bread-rolls.jpg'), title: 'Bread Rolls' },
    { src: asset('pastries/cookies.jpg'), title: 'Butter Cookies' },
    { src: asset('pastries/fruit-tart.jpg'), title: 'Fruit Tart' },
    { src: asset('pastries/pastry-collage.jpg'), title: 'Pastry Selection' },
  ],
  events: [
    { src: asset('events/catering-trays.jpg'), title: 'Event Catering Trays' },
    { src: asset('events/serving-guests.jpg'), title: 'Serving Guests' },
    { src: asset('events/party-rice-tray.jpg'), title: 'Party Rice Tray' },
  ],
  training: [
    { src: asset('training/kitchen-practical.jpg'), title: 'Hands-On Kitchen Practical' },
    { src: asset('training/kitchen-session-1.jpg'), title: 'Culinary Training Session' },
    { src: asset('training/kitchen-session-2.jpg'), title: 'Practical Class in Progress' },
    { src: asset('training/kitchen-session-3.jpg'), title: 'Learning Together in the Kitchen' },
    { src: asset('training/chopping-practice.jpg'), title: 'Chopping & Prep Practice' },
    { src: asset('training/vegetable-prep-1.jpg'), title: 'Vegetable Prep' },
    { src: asset('training/vegetable-prep-2.jpg'), title: 'Knife Skills Practice' },
    { src: asset('training/mortar-pounding-1.jpg'), title: 'Pounding Practice' },
    { src: asset('training/mortar-pounding-2.jpg'), title: 'Traditional Pounding' },
    { src: asset('training/stove-practice-1.jpg'), title: 'Stove & Pot Practice' },
    { src: asset('training/stove-practice-2.jpg'), title: 'Cooking on the Stove' },
    { src: asset('training/stove-practice-3.jpg'), title: 'Practical Cooking Session' },
    { src: asset('training/ingredients-spread-1.jpg'), title: 'Ingredients & Mise en Place' },
    { src: asset('training/ingredients-spread-2.jpg'), title: 'Class Ingredients Spread' },
    { src: asset('training/ingredients-spread-3.jpg'), title: 'Ready for Practicals' },
    { src: asset('training/plating-session-1.jpg'), title: 'Plating & Presentation' },
    { src: asset('training/tasting-session.jpg'), title: 'Tasting & Review' },
    { src: asset('training/dining-practice-1.jpg'), title: 'Dining & Service Practice' },
    { src: asset('training/dining-practice-2.jpg'), title: 'Table Service Practice' },
    { src: asset('training/fried-rice-tray.jpg'), title: 'Student Practical Output' },
    { src: asset('training/plated-meals.jpg'), title: 'Plated Student Dishes' },
    { src: asset('training/graduation-group.jpg'), title: 'Training Graduation Day' },
  ],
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
