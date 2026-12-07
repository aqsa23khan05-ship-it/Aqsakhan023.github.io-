export type WorldId = 'cakes' | 'north-indian' | 'drinks' | 'candies';

export interface FlavorWorld {
  id: WorldId;
  label: string;
  headline: string;
  subheadline: string;
  description: string;
  bgHex: string;
  surfaceHex: string;
  accentHex: string;
  inkHex: string;
  onAccentHex: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  signatureItemId: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: WorldId;
  categoryLabel: string;
  price: number;
  unit: string;
  dietary: '100% Veg' | 'Eggless Available' | 'Chilled';
  description: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  featured?: boolean;
}

export const BUSINESS_INFO = {
  name: 'The Bakers Factory',
  city: 'Jhansi',
  address: 'Below Lakme Salon, Station Road, Civil Lines, Jhansi, UP 284001',
  landmark: 'Near Allahabad Bank Chauraha',
  hours: 'Open Daily · 10:00 AM – 10:30 PM',
  phone: '+91 70810 36036',
  instagramTag: '#TheBakersFactoryJhansi',
};

export const FLAVOR_WORLDS: FlavorWorld[] = [
  {
    id: 'cakes',
    label: 'Cakes & Pastries',
    headline: 'Whipped, Layered & Baked for Jhansi Celebrations.',
    subheadline: 'Fresh Cream · Belgian Truffle · Custom Tiers',
    description:
      'From Pineapple Indulgence and Red Velvet Cheesecakes to midnight-ready Belgian Chocolate Truffle cakes—crafted fresh every morning in our Civil Lines kitchen.',
    bgHex: '#FFD372',
    surfaceHex: '#FFF8E3',
    accentHex: '#F15B40',
    inkHex: '#2B3D73',
    onAccentHex: '#FFFFFF',
    image: './src/assets/images/hero_celebration_cake_1796673691152.jpg',
    imageAlt: 'Layered Belgian chocolate truffle celebration cake with fresh berries on a goldenrod pedestal',
    highlights: ['Same-Day Custom Orders', '100% Eggless Options', 'Freshly Baked Sponge'],
    signatureItemId: 'cake-belgian-truffle',
  },
  {
    id: 'north-indian',
    label: 'North Indian Kitchen',
    headline: 'Smoky Tandoor Plates & Rich Spice Gravies.',
    subheadline: 'Paneer Curries · Butter Naan · Savory Wraps',
    description:
      'Hearty North Indian classics cooked to order—velvety Paneer Butter Masala, slow-simmered Dal Makhani, crisp garlic naan, and street-style chilli paneer wraps.',
    bgHex: '#D84329',
    surfaceHex: '#FFF4EF',
    accentHex: '#FFD372',
    inkHex: '#FFFDF7',
    onAccentHex: '#1B254B',
    image: './src/assets/images/north_indian_feast_1796673692866.jpg',
    imageAlt: 'North Indian feast with creamy paneer butter masala, dal makhani, and warm butter naan',
    highlights: ['Freshly Ground Spices', 'Charred Tandoor Breads', '100% Vegetarian Kitchen'],
    signatureItemId: 'ni-paneer-feast',
  },
  {
    id: 'drinks',
    label: 'Soft Drinks & Shakes',
    headline: 'Ice-Cold Fizz & Thick Velvet Frappes.',
    subheadline: 'Mint Mojitos · Soft Drinks · Cold Coffee',
    description:
      'Beat the Jhansi afternoon heat with sparkling citrus soft drinks, crushed-mint virgin mojitos, masala lemonades, and thick Belgian chocolate frappes.',
    bgHex: '#88C1F8',
    surfaceHex: '#EFF7FF',
    accentHex: '#2B3D73',
    inkHex: '#182449',
    onAccentHex: '#FFFFFF',
    image: './src/assets/images/chilled_soft_drinks_shakes_1796673692752.jpg',
    imageAlt: 'Chilled citrus sparkling soft drink, fresh mint mojito, and thick chocolate frappe',
    highlights: ['Crushed Ice & Fresh Mint', 'Chilled Glass Bottles', 'Rich Espresso Blends'],
    signatureItemId: 'drink-mint-mojito',
  },
  {
    id: 'candies',
    label: 'Candies & Treats',
    headline: 'Nostalgic Candy Jars & Hand-Packed Hampers.',
    subheadline: 'Fruit Jellies · Chocolate Toffees · Cookies',
    description:
      'Fill a tin or gift box with tangy fruit jellies, swirling peppermint drops, caramel chocolate toffees, and crisp Gol Kaju bakery cookies.',
    bgHex: '#F9B4C4',
    surfaceHex: '#FFF2F6',
    accentHex: '#2B3D73',
    inkHex: '#2B3D73',
    onAccentHex: '#FFFFFF',
    image: './src/assets/images/colorful_candies_confectionery_1796673693846.jpg',
    imageAlt: 'Glass apothecary jars overflowing with colorful fruit jellies, artisan candies, and toffees',
    highlights: ['Curated Gift Hampers', 'Classic Fruit & Mint Drops', 'Oven-Crisp Tea Cookies'],
    signatureItemId: 'candy-party-jar',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cake-belgian-truffle',
    name: 'Belgian Chocolate Truffle Cake',
    category: 'cakes',
    categoryLabel: 'Cakes & Pastries',
    price: 650,
    unit: '500g',
    dietary: 'Eggless Available',
    description: 'Dark cocoa sponge layered with glossy bittersweet Belgian chocolate ganache and fresh seasonal berries.',
    image: './src/assets/images/hero_celebration_cake_1796673691152.jpg',
    imageAlt: 'Belgian Chocolate Truffle celebration cake',
    accentHex: '#FFD372',
    featured: true,
  },
  {
    id: 'cake-pineapple-indulgence',
    name: 'Pineapple Indulgence Pastry Trio',
    category: 'cakes',
    categoryLabel: 'Cakes & Pastries',
    price: 360,
    unit: 'Box of 3',
    dietary: 'Eggless Available',
    description: 'House-favorite Pineapple Indulgence paired with Red Velvet Cream Cheese and Hazelnut Fudge slices.',
    image: './src/assets/images/artisan_cakes_pastries_1796673692128.jpg',
    imageAlt: 'Pineapple, Red Velvet, and Chocolate Fudge pastry slices on colorful plates',
    accentHex: '#FFD372',
    featured: true,
  },
  {
    id: 'cake-custom-tier',
    name: 'Custom Celebration Cake (1 kg)',
    category: 'cakes',
    categoryLabel: 'Cakes & Pastries',
    price: 1150,
    unit: '1 kg',
    dietary: 'Eggless Available',
    description: 'Personalized birthday or anniversary cake in Oreo Magic, Butterscotch Crunch, or Black Forest Delight.',
    image: './src/assets/images/hero_celebration_cake_1796673691152.jpg',
    imageAlt: 'Custom tiered celebration cake',
    accentHex: '#FFD372',
  },
  {
    id: 'ni-paneer-feast',
    name: 'Paneer Butter Masala & Butter Naan',
    category: 'north-indian',
    categoryLabel: 'North Indian',
    price: 340,
    unit: 'Full Plate',
    dietary: '100% Veg',
    description: 'Soft cottage cheese simmered in velvet tomato-cashew makhani gravy, served with two crisp butter naans.',
    image: './src/assets/images/north_indian_feast_1796673692866.jpg',
    imageAlt: 'Paneer Butter Masala served in copper bowl with butter naan',
    accentHex: '#F15B40',
    featured: true,
  },
  {
    id: 'ni-dal-makhani-combo',
    name: 'Slow-Simmered Dal Makhani Thali',
    category: 'north-indian',
    categoryLabel: 'North Indian',
    price: 310,
    unit: 'Combo Meal',
    dietary: '100% Veg',
    description: 'Overnight-simmered black lentils finished with white butter, served alongside jeera rice and mint chutney.',
    image: './src/assets/images/north_indian_feast_1796673692866.jpg',
    imageAlt: 'Dal Makhani with jeera rice and fresh mint chutney',
    accentHex: '#F15B40',
  },
  {
    id: 'ni-chilli-paneer-wrap',
    name: 'Spiced Chilli Paneer Roll & Sides',
    category: 'north-indian',
    categoryLabel: 'North Indian',
    price: 210,
    unit: '2 Rolls',
    dietary: '100% Veg',
    description: 'Charred paneer cubes tossed with bell peppers, garlic-ginger glaze, and tangy mint mayo wrapped warm.',
    image: './src/assets/images/north_indian_feast_1796673692866.jpg',
    imageAlt: 'North Indian spiced paneer preparation',
    accentHex: '#F15B40',
  },
  {
    id: 'drink-mint-mojito',
    name: 'Fresh Mint & Lime Mojito',
    category: 'drinks',
    categoryLabel: 'Soft Drinks & Shakes',
    price: 130,
    unit: '350 ml',
    dietary: 'Chilled',
    description: 'Muddled garden mint, squeezed Jhansi lime, crushed ice, and sparkling soda for an instant cool-down.',
    image: './src/assets/images/chilled_soft_drinks_shakes_1796673692752.jpg',
    imageAlt: 'Chilled sparkling mint mojito with fresh lime slices',
    accentHex: '#88C1F8',
    featured: true,
  },
  {
    id: 'drink-choco-frappe',
    name: 'German Chocolate Cold Frappe',
    category: 'drinks',
    categoryLabel: 'Soft Drinks & Shakes',
    price: 175,
    unit: '400 ml',
    dietary: 'Chilled',
    description: 'Double-blended espresso and thick cocoa ice cream topped with whipped cream and dark fudge drizzle.',
    image: './src/assets/images/chilled_soft_drinks_shakes_1796673692752.jpg',
    imageAlt: 'Thick German chocolate cold frappe in mason jar',
    accentHex: '#88C1F8',
  },
  {
    id: 'drink-citrus-fizz',
    name: 'Sparkling Orange & Masala Fizz',
    category: 'drinks',
    categoryLabel: 'Soft Drinks & Shakes',
    price: 110,
    unit: '350 ml',
    dietary: 'Chilled',
    description: 'Chilled classic soft drink refresher infused with fresh Valencia orange slice and roasted cumin tang.',
    image: './src/assets/images/chilled_soft_drinks_shakes_1796673692752.jpg',
    imageAlt: 'Sparkling orange soft drink over ice',
    accentHex: '#88C1F8',
  },
  {
    id: 'candy-party-jar',
    name: 'Assorted Fruit Jelly & Candy Jar',
    category: 'candies',
    categoryLabel: 'Candies & Treats',
    price: 240,
    unit: '300g Jar',
    dietary: '100% Veg',
    description: 'Reusable glass jar packed with sugar-dusted fruit jellies, tangy citrus drops, and swirled mints.',
    image: './src/assets/images/colorful_candies_confectionery_1796673693846.jpg',
    imageAlt: 'Glass jar filled with colorful fruit jellies and swirled candies',
    accentHex: '#F9B4C4',
    featured: true,
  },
  {
    id: 'candy-toffee-bites',
    name: 'Roasted Almond Toffee Bites',
    category: 'candies',
    categoryLabel: 'Candies & Treats',
    price: 280,
    unit: '250g Box',
    dietary: '100% Veg',
    description: 'Slow-cooked butter caramel toffees coated in dark milk chocolate and crushed toasted almonds.',
    image: './src/assets/images/colorful_candies_confectionery_1796673693846.jpg',
    imageAlt: 'Chocolate coated caramel toffee bites',
    accentHex: '#F9B4C4',
  },
  {
    id: 'candy-kaju-hamper',
    name: 'Gol Kaju Cookies & Candy Gift Box',
    category: 'candies',
    categoryLabel: 'Candies & Treats',
    price: 490,
    unit: 'Celebration Box',
    dietary: '100% Veg',
    description: 'Our signature Jhansi gifting box pairing crisp Gol Kaju biscuits with assorted fruit candies and chocolates.',
    image: './src/assets/images/colorful_candies_confectionery_1796673693846.jpg',
    imageAlt: 'Assorted bakery candies and sweet gift hamper',
    accentHex: '#F9B4C4',
  },
];
