export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategory =
  | 'All-Day Breakfast'
  | 'Burgers & Sandwiches'
  | 'Rolls & Wraps'
  | 'Snacks & Fast Food'
  | 'Indian Meals'
  | 'Shakes & Coffee'
  | 'Desserts';

export type GalleryCategory = 'Outlet' | 'Dishes' | 'Late-Night Bites' | 'Exterior';

export interface StoreDetails {
  brandName: string;
  fullName: string;
  tagline: string;
  streetAddress: string;
  areaLine: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  email: string;
  googleRating: string;
  reviewCount: string;
  ownerName: string;
  ownerTitle: string;
  ownerYears: string;
  ownerQuote: string;
  ownerStory: string;
  ownerPhotoUrl: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  diet: 'Veg' | 'Non-Veg';
  featured?: boolean;
  timingNote?: string;
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  imageUrl: string;
  alt: string;
  aspect?: 'wide' | 'standard';
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  when: string;
  text: string;
  highlight: string;
}

export const COORDINATES = {
  lat: 15.3866256,
  lng: 73.8440025,
  label: '15.3866256, 73.8440025',
  satelliteEmbedUrl:
    'https://maps.google.com/maps?q=15.3866256,73.8440025&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.3866256,73.8440025',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=15.3866256,73.8440025',
};

export const IMAGES = {
  heroSpread: '/src/assets/images/hero_cafe_spread_1798649157503.jpg',
  burgerFries: '/src/assets/images/dish_burger_fries_1798649159757.jpg',
  indianMeal: '/src/assets/images/dish_indian_meal_1798649157272.jpg',
  rollWrap: '/src/assets/images/dish_roll_wrap_1798649158524.jpg',
  shakesCoffee: '/src/assets/images/dish_shakes_coffee_1798649160353.jpg',
  exteriorNight: '/src/assets/images/cafe_exterior_night_1798649158865.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All-Day Breakfast',
  'Burgers & Sandwiches',
  'Rolls & Wraps',
  'Snacks & Fast Food',
  'Indian Meals',
  'Shakes & Coffee',
  'Desserts',
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Outlet',
  'Dishes',
  'Late-Night Bites',
  'Exterior',
];

export const DEFAULT_STORE_DETAILS: StoreDetails = {
  brandName: 'The Temptation',
  fullName: 'The Temptation Dabolim - 24x7 Complete Food Shop',
  tagline: 'Hot kitchens, fresh coffee, and comforting meals every hour of the day and night in Dabolim, Goa.',
  streetAddress: '[Exact Street Address / Shop No. Placeholder], Near Dabolim Airport Road',
  areaLine: 'Dabolim, South Goa, Goa 403801',
  phoneDisplay: '+91 98765 43210 (Editable Placeholder)',
  phoneHref: '+919876543210',
  whatsappDigits: '919876543210',
  email: 'hello@temptationdabolim.example',
  googleRating: '4.6',
  reviewCount: '320+',
  ownerName: '[Owner Full Name Placeholder]',
  ownerTitle: 'Founder & Kitchen Host',
  ownerYears: 'Serving Dabolim round the clock',
  ownerQuote:
    'Whether you are catching a 3 AM flight out of Dabolim or dropping in after a late shift, you should always find warm food, honest flavours, and a welcoming table.',
  ownerStory:
    'Built for travellers, families, and night owls around Dabolim, The Temptation started with one simple promise: a complete food shop where the grill, tandoor, and coffee bar stay ready 24 hours a day. Edit this paragraph from the Customize Details panel to share your family story, milestones, and kitchen philosophy.',
  ownerPhotoUrl: '',
};

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  // All-Day Breakfast
  {
    id: 'bf-1',
    name: 'Classic Masala Omelette & Buttered Pav',
    category: 'All-Day Breakfast',
    description: 'Three-egg omelette folded with onions, green chillies, coriander, and toasted local Goan pav.',
    price: 130,
    diet: 'Non-Veg',
    featured: false,
    timingNote: 'Served 24x7',
    imageUrl: IMAGES.heroSpread,
  },
  {
    id: 'bf-2',
    name: 'Aloo Paratha Plate with Curd & Pickle',
    category: 'All-Day Breakfast',
    description: 'Two tawa-roasted spiced potato parathas finished with ghee, served alongside thick curd and mango pickle.',
    price: 145,
    diet: 'Veg',
    timingNote: 'Served 24x7',
    imageUrl: IMAGES.indianMeal,
  },
  {
    id: 'bf-3',
    name: 'Bun Maska & Cutting Masala Chai',
    category: 'All-Day Breakfast',
    description: 'Warm sweet bun generously layered with whipped butter paired with freshly brewed cardamom ginger chai.',
    price: 95,
    diet: 'Veg',
    timingNote: 'Served 24x7',
    imageUrl: IMAGES.shakesCoffee,
  },
  {
    id: 'bf-4',
    name: 'Grilled Paneer & Cheese Toastie',
    category: 'All-Day Breakfast',
    description: 'Crusty sourdough toast loaded with herb-marinated paneer, melted cheddar, and house mint chutney.',
    price: 165,
    diet: 'Veg',
    timingNote: 'Served 24x7',
    imageUrl: IMAGES.burgerFries,
  },

  // Burgers & Sandwiches
  {
    id: 'bg-1',
    name: 'Signature Temptation Cheese Burger',
    category: 'Burgers & Sandwiches',
    description: 'Flame-grilled patty, aged cheddar, caramelized onions, crisp lettuce, and smoky house sauce in brioche.',
    price: 220,
    diet: 'Non-Veg',
    featured: true,
    timingNote: 'House favourite',
    imageUrl: IMAGES.burgerFries,
  },
  {
    id: 'bg-2',
    name: 'Crispy Peri-Peri Paneer Burger',
    category: 'Burgers & Sandwiches',
    description: 'Golden-crusted cottage cheese fillet tossed in peri-peri spice with coleslaw and chipotle mayo.',
    price: 195,
    diet: 'Veg',
    timingNote: 'Popular late-night',
    imageUrl: IMAGES.burgerFries,
  },
  {
    id: 'bg-3',
    name: 'Bombay Masala Club Sandwich',
    category: 'Burgers & Sandwiches',
    description: 'Triple-decker toasted sandwich stacked with spiced potato, cucumber, tomato, beetroot, and Amul cheese.',
    price: 170,
    diet: 'Veg',
    timingNote: 'Served with chips',
    imageUrl: IMAGES.heroSpread,
  },
  {
    id: 'bg-4',
    name: 'Smoky Chicken Tikka Grilled Sandwich',
    category: 'Burgers & Sandwiches',
    description: 'Char-grilled chicken tikka chunks, red paprika, melted mozzarella, and garlic herb spread.',
    price: 210,
    diet: 'Non-Veg',
    timingNote: 'Best paired with cold coffee',
    imageUrl: IMAGES.burgerFries,
  },

  // Rolls & Wraps
  {
    id: 'rl-1',
    name: 'Charred Chicken Tikka Kathi Roll',
    category: 'Rolls & Wraps',
    description: 'Smoky tandoori chicken rolled inside a flaky tawa paratha with pickled onions, lime, and mint chutney.',
    price: 185,
    diet: 'Non-Veg',
    featured: true,
    timingNote: 'Best seller',
    imageUrl: IMAGES.rollWrap,
  },
  {
    id: 'rl-2',
    name: 'Double Egg Malai Paneer Roll',
    category: 'Rolls & Wraps',
    description: 'Creamy spiced paneer tikka wrapped in an egg-coated paratha with crunchy capsicum and chat masala.',
    price: 175,
    diet: 'Non-Veg',
    timingNote: 'Quick takeaway',
    imageUrl: IMAGES.rollWrap,
  },
  {
    id: 'rl-3',
    name: 'Tandoori Paneer Bhuna Wrap',
    category: 'Rolls & Wraps',
    description: 'Slow-cooked paneer in aromatic bhuna gravy, crisp onions, coriander, and cooling hung-curd dip.',
    price: 165,
    diet: 'Veg',
    timingNote: 'Takeaway ready',
    imageUrl: IMAGES.rollWrap,
  },
  {
    id: 'rl-4',
    name: 'Crispy Falafel & Garlic Toum Wrap',
    category: 'Rolls & Wraps',
    description: 'Golden herb chickpea fritters, fresh salad ribbons, pickled turnips, and whipped garlic sauce.',
    price: 160,
    diet: 'Veg',
    timingNote: 'Light & filling',
    imageUrl: IMAGES.heroSpread,
  },

  // Snacks & Fast Food
  {
    id: 'sn-1',
    name: 'Masala Seasoned Peri-Peri Fries',
    category: 'Snacks & Fast Food',
    description: 'Double-fried golden potato batons dusted with tangy peri-peri masala and served with garlic aioli.',
    price: 135,
    diet: 'Veg',
    timingNote: 'Sharing portion',
    imageUrl: IMAGES.burgerFries,
  },
  {
    id: 'sn-2',
    name: 'Cheesy Loaded Chicken Fries',
    category: 'Snacks & Fast Food',
    description: 'Crispy fries smothered in warm cheddar sauce, spiced grilled chicken bits, jalapenos, and spring onion.',
    price: 215,
    diet: 'Non-Veg',
    timingNote: 'Late-night classic',
    imageUrl: IMAGES.heroSpread,
  },
  {
    id: 'sn-3',
    name: 'Crispy Veg Hakka Noodles',
    category: 'Snacks & Fast Food',
    description: 'Wok-tossed noodles with crunchy julienned vegetables, soy glaze, cracked pepper, and burnt garlic.',
    price: 180,
    diet: 'Veg',
    timingNote: 'Made fresh to order',
    imageUrl: IMAGES.rollWrap,
  },
  {
    id: 'sn-4',
    name: 'Honey Chilli Potato Bites',
    category: 'Snacks & Fast Food',
    description: 'Crisp potato fingers tossed in a sweet-spicy sesame glaze with roasted peanuts and fresh scallions.',
    price: 175,
    diet: 'Veg',
    timingNote: 'Crowd pleaser',
    imageUrl: IMAGES.burgerFries,
  },

  // Indian Meals
  {
    id: 'im-1',
    name: 'Butter Chicken & Garlic Naan Platter',
    category: 'Indian Meals',
    description: 'Velvety tomato-butter gravy with tender tandoori chicken, flaky buttered garlic naan, and jeera rice.',
    price: 320,
    diet: 'Non-Veg',
    featured: true,
    timingNote: 'Full comfort meal',
    imageUrl: IMAGES.indianMeal,
  },
  {
    id: 'im-2',
    name: 'Paneer Butter Masala Meal Box',
    category: 'Indian Meals',
    description: 'Rich cashew-tomato curry with soft paneer cubes, fragrant jeera rice, two rotis, and onion salad.',
    price: 275,
    diet: 'Veg',
    featured: true,
    timingNote: 'Ideal for flights',
    imageUrl: IMAGES.indianMeal,
  },
  {
    id: 'im-3',
    name: 'Hyderabadi Chicken Dum Biryani',
    category: 'Indian Meals',
    description: 'Long-grain saffron basmati slow-cooked with spiced chicken, caramelized onions, raita, and mirchi salan.',
    price: 290,
    diet: 'Non-Veg',
    timingNote: 'Fresh batches',
    imageUrl: IMAGES.indianMeal,
  },
  {
    id: 'im-4',
    name: 'Dal Tadka & Jeera Rice Bowl',
    category: 'Indian Meals',
    description: 'Comforting yellow lentils tempered with ghee, cumin, roasted garlic, and red chillies over steamed rice.',
    price: 210,
    diet: 'Veg',
    timingNote: 'Warm 24x7 comfort',
    imageUrl: IMAGES.indianMeal,
  },

  // Shakes & Coffee
  {
    id: 'sc-1',
    name: 'Classic Thick Cold Coffee Shake',
    category: 'Shakes & Coffee',
    description: 'Double espresso shot blended with chilled milk, vanilla cream, and dark cocoa dust.',
    price: 155,
    diet: 'Veg',
    featured: true,
    timingNote: 'Signature pour',
    imageUrl: IMAGES.shakesCoffee,
  },
  {
    id: 'sc-2',
    name: 'Belgian Dark Chocolate Freak Shake',
    category: 'Shakes & Coffee',
    description: 'Decadent cocoa milkshake layered with dark fudge drizzle and whipped cream.',
    price: 185,
    diet: 'Veg',
    timingNote: 'Chilled to order',
    imageUrl: IMAGES.shakesCoffee,
  },
  {
    id: 'sc-3',
    name: 'Artisan Hot Cappuccino',
    category: 'Shakes & Coffee',
    description: 'Freshly pulled espresso balanced with velvety steamed milk and fine cocoa micro-foam.',
    price: 120,
    diet: 'Veg',
    timingNote: 'Airport pick-me-up',
    imageUrl: IMAGES.shakesCoffee,
  },
  {
    id: 'sc-4',
    name: 'Fresh Alphonso Mango Milkshake',
    category: 'Shakes & Coffee',
    description: 'Smooth seasonal mango pulp blended with creamy cold milk and subtle cardamom aroma.',
    price: 170,
    diet: 'Veg',
    timingNote: 'Refreshing Goa favourite',
    imageUrl: IMAGES.shakesCoffee,
  },

  // Desserts
  {
    id: 'ds-1',
    name: 'Warm Walnut Fudge Brownie',
    category: 'Desserts',
    description: 'Rich baked chocolate brownie served warm with drizzled dark ganache and vanilla scoop option.',
    price: 165,
    diet: 'Veg',
    featured: true,
    timingNote: 'Best served warm',
    imageUrl: IMAGES.shakesCoffee,
  },
  {
    id: 'ds-2',
    name: 'Flaky Almond Puff Pastry & Ice Cream',
    category: 'Desserts',
    description: 'Crisp caramelized puff layered with toasted almonds, icing sugar, and a cold vanilla scoop.',
    price: 175,
    diet: 'Veg',
    timingNote: 'Late-night treat',
    imageUrl: IMAGES.heroSpread,
  },
  {
    id: 'ds-3',
    name: 'Warm Gulab Jamun (2 Pcs)',
    category: 'Desserts',
    description: 'Soft khoya dumplings steeped in saffron-cardamom syrup and topped with slivered pistachios.',
    price: 110,
    diet: 'Veg',
    timingNote: 'Traditional sweet',
    imageUrl: IMAGES.indianMeal,
  },
  {
    id: 'ds-4',
    name: 'Classic Espresso Tiramisu Cup',
    category: 'Desserts',
    description: 'Chilled layers of coffee-soaked sponge, whipped mascarpone cream, and unsweetened cocoa.',
    price: 195,
    diet: 'Veg',
    timingNote: 'Grab & go cup',
    imageUrl: IMAGES.shakesCoffee,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'After-Hours Storefront in Dabolim',
    caption: 'Warm amber light welcomes late-night flyers, locals, and families around the clock.',
    category: 'Exterior',
    imageUrl: IMAGES.exteriorNight,
    alt: 'Evening exterior of The Temptation Dabolim food shop with warm glowing lights',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Midnight Table Spread',
    caption: 'Burgers, kathi rolls, loaded fries, iced cold coffee, and flaky dessert served fresh at any hour.',
    category: 'Late-Night Bites',
    imageUrl: IMAGES.heroSpread,
    alt: 'Wide cafe spread featuring burger, roll, iced coffee, fries, and pastry under warm lighting',
    aspect: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Signature Cheese Burger & Masala Fries',
    caption: 'Toasted sesame brioche, melted aged cheddar, caramelized onions, and seasoned golden fries.',
    category: 'Dishes',
    imageUrl: IMAGES.burgerFries,
    alt: 'Grilled gourmet burger with melted cheese and seasoned masala fries',
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Butter Masala Platter with Garlic Naan',
    caption: 'Full-flavoured Indian comfort food plated with charred naan, jeera rice, and crisp onion rings.',
    category: 'Dishes',
    imageUrl: IMAGES.indianMeal,
    alt: 'Indian curry platter with garlic naan and jeera rice on dark tableware',
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Charred Kathi Rolls & Mint Chutney',
    caption: 'Packed fresh to travel easily for airport runs, beach drives, or quick office lunches.',
    category: 'Late-Night Bites',
    imageUrl: IMAGES.rollWrap,
    alt: 'Freshly grilled Indian kathi rolls sliced diagonally with mint chutney',
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Espresso Counter, Shakes & Warm Brownie',
    caption: 'House cold coffee shakes, hot cappuccinos, and rich chocolate brownies brewed 24x7.',
    category: 'Outlet',
    imageUrl: IMAGES.shakesCoffee,
    alt: 'Tall cold coffee shake, cappuccino with latte art, and chocolate brownie on wooden table',
    aspect: 'standard',
  },
];

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rohan Desai',
    role: 'Frequent Flyer · Sample Review',
    rating: 5,
    when: '2:15 AM visit',
    highlight: 'Lifesaver before early flights',
    text: 'Landed hungry at Dabolim well past midnight and found hot chicken tikka rolls and cold coffee within ten minutes. Clean seating, honest prices, and polite counter staff.',
  },
  {
    id: 'rev-2',
    author: 'Meera Kulkarni',
    role: 'Local Resident · Sample Review',
    rating: 5,
    when: 'Weekend dinner',
    highlight: 'Consistent Indian meals & burgers',
    text: 'Rare to find one place in South Goa that nails both butter masala with garlic naan and a proper grilled cheese burger. Our go-to takeaway spot for family nights.',
  },
  {
    id: 'rev-3',
    author: 'Aarav Fernandes',
    role: 'Hospitality Crew · Sample Review',
    rating: 4,
    when: '4:00 AM shift break',
    highlight: 'Fast takeaway packaging',
    text: 'Appreciate that the kitchen is genuinely active 24x7 instead of handing out stale snacks. Bun maska with ginger chai and peri-peri fries hit the spot every time.',
  },
  {
    id: 'rev-4',
    author: 'Priya Nair',
    role: 'Visiting Family · Sample Review',
    rating: 5,
    when: 'Sunday breakfast',
    highlight: 'Warm, relaxed cafe ambience',
    text: 'Stopped by on our way from the airport to Colva. Kids loved the chocolate freak shake and warm brownie while we enjoyed parathas and hot cappuccinos.',
  },
];

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  const cleanDigits = whatsappDigits.replace(/\D/g, '') || '919876543210';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(phoneHref: string): string {
  const cleaned = phoneHref.replace(/[^\d+]/g, '');
  return `tel:${cleaned || '+919876543210'}`;
}
