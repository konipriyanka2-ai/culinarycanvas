export type Dish = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Appetizers' | 'Mains' | 'Desserts' | 'Drinks';
  imageId: string;
  rating: number;
  reviews: number;
};

export const menuData: Dish[] = [
  {
    id: '1',
    name: 'Sienna Bruschetta',
    description: 'Toasted artisan bread with vine-ripened tomatoes, fresh basil, garlic, and a drizzle of balsamic glaze.',
    price: '12.00',
    category: 'Appetizers',
    imageId: 'menu-bruschetta',
    rating: 4.5,
    reviews: 82,
  },
  {
    id: '2',
    name: 'Canvas Carbonara',
    description: 'Handmade spaghetti with a creamy sauce of egg yolk, pecorino cheese, and crispy pancetta.',
    price: '22.00',
    category: 'Mains',
    imageId: 'menu-pasta',
    rating: 4.8,
    reviews: 154,
  },
  {
    id: '3',
    name: 'The Gilded Steak',
    description: '8oz prime filet mignon, grilled to perfection, served with truffle mashed potatoes and asparagus.',
    price: '45.00',
    category: 'Mains',
    imageId: 'menu-steak',
    rating: 4.9,
    reviews: 210,
  },
  {
    id: '4',
    name: 'Golden Pan-Seared Salmon',
    description: 'Crispy-skin salmon fillet on a bed of quinoa with a lemon-butter and dill sauce.',
    price: '28.00',
    category: 'Mains',
    imageId: 'menu-salmon',
    rating: 4.7,
    reviews: 112,
  },
  {
    id: '5',
    name: 'Molten Chocolate Canvas',
    description: 'A rich chocolate lava cake with a warm, gooey center, served with vanilla bean ice cream.',
    price: '14.00',
    category: 'Desserts',
    imageId: 'menu-cake',
    rating: 4.9,
    reviews: 189,
  },
  {
    id: '6',
    name: "The Alchemist's Tonic",
    description: 'A refreshing mix of gin, elderflower liqueur, cucumber, and mint, topped with sparkling water.',
    price: '16.00',
    category: 'Drinks',
    imageId: 'menu-cocktail',
    rating: 4.6,
    reviews: 95,
  },
];
