import {
  CAKE_ARTISTRY_LIST,
  CAKE_COLLECTIONS_LIST,
  CAKES_CATALOG,
  DRINKS_CATALOG,
  EVENTS_CATALOG,
  FOODS_CATALOG,
  PASTRIES_CATALOG,
  TRAINING_CATALOG,
} from './catalog';

export const CATALOG_PAGE_CONFIG = {
  cakes: {
    id: 'cakes',
    title: 'Cakes & Cake Artistry',
    items: CAKES_CATALOG,
    highlights: [
      { title: 'Our 10 Cake Collections', items: CAKE_COLLECTIONS_LIST },
      { title: 'Speciality Creations & Artistry', items: CAKE_ARTISTRY_LIST },
    ],
  },
  pastries: {
    id: 'pastries',
    title: 'Pastries, Confectioneries & Small Chops',
    items: PASTRIES_CATALOG,
    highlights: [
      {
        title: 'Pastries & Confectioneries',
        items: [
          'Golden-Crust Meat Pies',
          'Savoury Fish Rolls',
          'Classic Ring Doughnuts',
          'Cinnamon Rolls',
          'Crunchy Chinchin',
          'DMV Crunchy Popcorn',
          'Fluffy Puff-Puff',
          'Signature Bonse',
          'Freshly Baked Pizza',
          'Signature Shawarma Wraps',
        ],
      },
      {
        title: 'Small Chops & Finger Foods',
        items: [
          'Crispy Spring Rolls',
          'Golden Samosas',
          'Mini Meat Pies',
          'Savoury Fish Rolls',
          'Fluffy Puff-Puff',
          'Bonse Bites',
        ],
      },
    ],
  },
  foods: {
    id: 'foods',
    title: 'Culinary & Food Services',
    items: FOODS_CATALOG,
    highlights: [
      {
        title: 'Rice, Quick Bites & Catering',
        items: [
          'Classic Jollof Rice',
          'Savoury Fried Rice',
          'Traditional Palm Oil Rice',
          'Special Rice Platters',
          'Signature Shawarma Wraps',
          'Freshly Prepared Pizza',
          'Private & Corporate Catering',
          'Bulk Food Production',
        ],
      },
    ],
  },
  drinks: {
    id: 'drinks',
    title: 'Beverages & Frozen Delights',
    items: DRINKS_CATALOG,
    highlights: [
      {
        title: 'Freshly Made Refreshments',
        items: [
          'Traditional Zobo Infusions',
          'Creamy Homemade Yoghurt',
          'Homemade Ice Cream',
          'Fresh Fruit Smoothies',
          'Natural Fruit Juices',
        ],
      },
    ],
  },
  events: {
    id: 'events',
    title: 'Event Services & Experiences',
    items: EVENTS_CATALOG,
    highlights: [
      {
        title: 'What We Deliver',
        items: [
          'Wedding Celebrations',
          'Birthday Celebrations',
          'Anniversary Celebrations',
          'Graduations & Baby Showers',
          'Corporate Events',
          'Private Celebrations',
          'Event Catering',
          'Cake & Dessert Experiences',
          'Small Chops & Refreshment Services',
        ],
      },
    ],
  },
  training: {
    id: 'training',
    title: 'Culinary Training & Skills Development',
    items: TRAINING_CATALOG,
    highlights: [
      {
        title: 'A. Cake Baking & Decoration',
        items: [
          'Basic Cake Baking',
          'Advanced Cake Baking',
          'Cake Filling & Layering',
          'Buttercream Techniques',
          'Fondant Application & Decoration',
          'Royal Icing',
          'Wafer Paper Artistry',
          'Bespoke Cake Design',
        ],
      },
      {
        title: 'B. Pastry & Confectionery Production',
        items: [
          'Meat Pie Production',
          'Doughnut Production',
          'Fish Roll Production',
          'Samosa Production',
          'Spring Roll Production',
          'Puff-Puff Production',
          'Bonse Production',
          'Cinnamon Roll Production',
          'Chinchin Production',
          'Pizza Production',
        ],
      },
      {
        title: 'C. Culinary & Food Production',
        items: [
          'Food Preparation Techniques',
          'Rice Preparation & Production',
          'Jollof Rice',
          'Fried Rice',
          'Palm Oil Rice',
          'Shawarma Production',
          'Food Presentation & Packaging',
        ],
      },
      {
        title: 'D. Food & Beverage Production',
        items: [
          'Zobo Production',
          'Yoghurt Production',
          'Ice Cream Production',
          'Smoothies',
          'Fruit Juices',
        ],
      },
      {
        title: 'E. Workplace Safety & Professional Competencies',
        items: [
          'Occupational Health, Safety & Workplace Practices',
          'Workplace Hazard Identification, Recognition & Control',
          'Emergency Preparedness & Response to Workplace Hazards',
          'Project Management & Work Organisation',
        ],
      },
      {
        title: 'Training & Development Approach',
        items: [
          'Structured Training Programmes',
          'Practical Hands-on Learning',
          'Individual and Group Training',
          'Professional Skills Development',
          'Vocational Training',
          'Entrepreneurship Development',
          'Skills Assessment',
          'Certificates of Completion',
          'Certificates of Proficiency',
          'Institutional & Collaborative Vocational Programmes',
        ],
      },
    ],
  },
};
