export const cocktails = [
  {
    id: 'dry-martini',
    name: 'Dry Martini',
    image: `${process.env.PUBLIC_URL}/images/dry martini.webp`,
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
    image: `${process.env.PUBLIC_URL}/images/paloma.webp`,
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
    image: `${process.env.PUBLIC_URL}/images/mojito.webp`,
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
    image: `${process.env.PUBLIC_URL}/images/magarita.webp`,
    requiredIngredients: [
      { name: 'Tequila', amount: '50 ml' },
      { name: 'Orange liqueur', amount: '25 ml' },
      { name: 'Lime', amount: '25 ml juice' },
      { name: 'Ice', amount: 'For shaking' },
    ],
    garnish: 'Salt rim',
  },
];
