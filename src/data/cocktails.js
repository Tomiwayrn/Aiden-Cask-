import dryMartiniImage from '../assests/images/dry martini.webp';
import palomaImage from '../assests/images/paloma.webp';
import mojitoImage from '../assests/images/mojito.webp';
import margaritaImage from '../assests/images/magarita.webp';

export const cocktails = [
  {
    id: 'dry-martini',
    name: 'Dry Martini',
    image: dryMartiniImage,
    requiredIngredients: [
      { name: 'Gin', amount: '60 ml' },
      { name: 'Dry vermouth', amount: '10 ml' },
      { name: 'Ice', amount: 'For mixing' },
    ],
    garnish: 'Olive',
  },
  {
    id: 'paloma',
    name: 'Paloma',
    image: palomaImage,
    requiredIngredients: [
      { name: 'Tequila', amount: '50 ml' },
      { name: 'Grapefruit soda', amount: '120 ml' },
      { name: 'Lime', amount: '15 ml juice' },
      { name: 'Ice', amount: 'For serving' },
    ],
    garnish: 'Lime wedge',
  },
  {
    id: 'mojito',
    name: 'Mojito',
    image: mojitoImage,
    requiredIngredients: [
      { name: 'White rum', amount: '50 ml' },
      { name: 'Lime', amount: '25 ml juice' },
      { name: 'Mint leaves', amount: '8 leaves' },
      { name: 'Sugar', amount: '2 tsp' },
      { name: 'Soda water', amount: 'To top' },
      { name: 'Ice', amount: 'For serving' },
    ],
    garnish: 'Mint sprig',
  },
  {
    id: 'margarita',
    name: 'Margarita',
    image: margaritaImage,
    requiredIngredients: [
      { name: 'Tequila', amount: '50 ml' },
      { name: 'Orange liqueur', amount: '25 ml' },
      { name: 'Lime', amount: '25 ml juice' },
      { name: 'Ice', amount: 'For shaking' },
    ],
    garnish: 'Salt rim',
  },
];
