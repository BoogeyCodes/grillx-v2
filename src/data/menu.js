// ===== BRAND =====
export const brand = {
  name: 'Grill X',
  tagline: 'Where Great Food Meets Great Moments',
  badge: 'By AW',
  phone: '03004002687',
  phoneRaw: '03004002687',
  phone2: '0423-7455094',
  phone2Raw: '04237455094',
  whatsapp: '923004002687',
  whatsappDisplay: '03004002687',
  timing: 'Open Daily · till 3 AM',
}

// ===== DELIVERY =====
// A flat charge inside the home area. Anywhere else is charged by distance and agreed on
// WhatsApp, so the site shows it as "by distance" and leaves it out of the total.
export const delivery = { area: 'Park View City', fee: 50 }

const num = (n) => Number(n).toLocaleString('en-PK')
export const fmtPrice = (n) => 'Rs. ' + num(n)

const img = (name) => 'images/food/' + name

// ===== DISH PHOTOS =====
// Most come from grillxofficial.com.pk (resized to WebP); a few were supplied by the owner;
// the dishes neither had a picture of use free stock photographs chosen to match the dish.
const slugify = (s) => s.toLowerCase().replace(/à/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// Photo files in public/images/menu.
const PHOTOS = new Set(['beef-patty-burger', 'behari-kabab-pizza', 'broast', 'bun-plaster', 'cheese-lover-pizza', 'chicken-a-la-kiev', 'chicken-cheese-shawarma', 'chicken-chowmein', 'chicken-corn-soup', 'chicken-fajita-burger', 'chicken-jalapeno-steak', 'chicken-mushroom-steak', 'chicken-nuggets-with-fries', 'chicken-parmesan', 'chicken-pepper-steak', 'chicken-sandwich', 'chicken-shawarma', 'chicken-supreme-pizza', 'chicken-tenders-with-fries', 'chicken-tikka-sandwich', 'chutney-roll', 'classic-beef-burger', 'classic-club-sandwich', 'crispy-chicken-strips-with-fries', 'crispy-chicken-wings', 'crispy-crunch-burger', 'crown-crust-pizza', 'fajita-pizza', 'fettuccine-alfredo', 'fish-burger-seasonal', 'fish-chips-seasonal', 'garlic-chicken-mushroom-steak', 'garlic-mayo-fries', 'grill-x-special-pizza', 'grilled-chicken-burger', 'grilled-chicken-cheese-sandwich', 'grilled-chicken-wings', 'hot-sour-soup', 'kabab-stuffer-pizza', 'loaded-fries', 'malai-boti-pizza', 'masala-fries', 'mexican-pizza', 'moroccan-chicken-steak', 'nugget-wrap', 'oven-baked-sandwich', 'paratha-roll', 'patty-burger', 'penne-arrabiata', 'peri-peri-pizza', 'pizza-fries', 'plain-fries', 'sesame-honey-wings', 'shami-burger', 'shawarma-platter', 'special-crunchy-pasta', 'spicy-fettuccine', 'spicy-grilled-chicken', 'sweet-chilli-wings', 'tarragon-chicken-steak', 'texas-chicken-burger', 'tikka-pizza', 'tortilla-wrap', 'vegetable-chowmein', 'vegetarian-pizza', 'yum-pum-burger', 'zinger-burger', 'zinger-paratha', 'zinger-shawarma', 'zinger-tower-burger', 'garlic-mushroom-chicken', 'pepperoni-pizza', 'steak-sizzler',
  // stock photographs (Pexels licence), one per dish; "-with-rice" is the same dish plated with rice
  'mushrooms-melted-burger', 'beef-fillet-cheese-burger', 'zinger-wrap', 'chef-special-dhaka-chicken', 'golden-crunch-tempura-prawns', 'fish-balls', 'chicken-momos', 'szechuan-momos', 'zinger-loaded-fries', 'spicy-dragon-soup', 'grill-x-special-soup', 'shanghai-noodles', 'grill-x-special-chowmein', 'garlic-fried-rice', 'vegetable-fried-rice', 'egg-fried-rice', 'chicken-fried-rice', 'chicken-masala-rice', 'grill-x-special-rice', 'quarter-broast', 'half-broast', 'full-broast', 'pepper-steak', 'chicken-manchurian-delight', 'kung-pao-chicken', 'classic-black-pepper-chicken', 'special-chicken-mongolian', 'thai-cashewnut-chicken', 'hot-garlic-chicken', 'chicken-teriyaki', 'chicken-chilli-dry', 'beef-with-black-pepper-sauce', 'szechuan-beef-delights', 'crispy-beijing-beef', 'beef-chilli-dry', 'szechuan-style-prawns', 'kung-pao-prawns', 'chef-special-prawns', 'hot-garlic-prawns', 'prawns-with-chilli-onion', 'crunchy-chicken-wrap', 'chicken-with-hot-garlic-sauce', 'chicken-manchurian-delight-with-rice', 'classic-black-pepper-chicken-with-rice', 'kung-pao-chicken-with-rice', 'chicken-teriyaki-with-rice', 'special-mongolian-chicken', 'chicken-chilli-dry-with-rice', 'thai-cashewnut-chicken-with-rice', 'beef-with-black-pepper-sauce-with-rice', 'crispy-beijing-beef-with-rice', 'szechuan-beef-delight', 'beef-chilli-dry-with-rice', 'fried-fish-with-sweet-chilli-sauce', 'kung-pao-fish', 'fish-with-hot-garlic-sauce', 'grill-x-special-fish', 'kung-pao-fish-with-rice', 'fried-fish-with-sweet-chilli-sauce-with-rice', 'fish-with-hot-garlic-sauce-with-rice', 'grill-x-special-fish-with-rice'])
// Dish -> photo file, where the two differ: dishes renamed on the printed menu keep their photo.
const PHOTO_ALIAS = {
  'tarragon-chicken': 'tarragon-chicken-steak',
  'moroccan-chicken': 'moroccan-chicken-steak',
  'chicken-tender-bites-with-fries': 'chicken-tenders-with-fries',
  'finger-fish': 'fish-chips-seasonal',
}
const fileOf = (name) => PHOTO_ALIAS[slugify(name)] || slugify(name)
// Sections whose dishes come plated with rice: a dish that is also sold on its own
// gets its own "-with-rice" photo there.
const WITH_RICE = new Set(['chickenrice', 'beefrice', 'seafoodrice'])
/** Real photo for a menu item (as served in section catId), or null when there is none. */
export const photoOf = (name, catId) => {
  const file = fileOf(name)
  if (WITH_RICE.has(catId) && PHOTOS.has(file + '-with-rice')) return 'images/menu/' + file + '-with-rice.webp'
  return PHOTOS.has(file) ? 'images/menu/' + file + '.webp' : null
}

// Section artwork lifted from the restaurant's printed menu card (upscaled, background
// removed): the hero and tile pictures of the wok sections.
const card = (name) => 'images/card/' + name + '.webp'

// ===== BRANCH (single location) =====
export const branches = [
  {
    id: 'parkview',
    name: 'Park View City',
    address: '83-Commercial, Rose Block, Main Boulevard, Park View City, Lahore',
    phone: '03004002687',
    whatsapp: '923004002687',
  },
]

// ===== BEST SELLERS (showcase) =====
export const bestSellers = [
  { id: 'bs-zinger-tower', name: 'Zinger Tower Burger', price: 640, img: img('burger.webp'), tag: 'Fan Favourite' },
  { id: 'bs-special-pizza', name: 'Grill-X Special Pizza', price: 800, img: img('pizza.webp'), tag: 'Signature' },
  { id: 'bs-jalapeno-steak', name: 'Chicken Jalapeno Steak', price: 1290, img: img('steak.webp'), tag: 'Chef’s Pick' },
  { id: 'bs-honey-wings', name: 'Sesame Honey Wings', price: 500, img: img('wings.webp'), tag: 'Sticky & Sweet' },
  { id: 'bs-loaded-fries', name: 'Loaded Fries', price: 500, img: img('fries.webp'), tag: 'Loaded' },
  { id: 'bs-club', name: 'Classic Club Sandwich', price: 580, img: img('sandwich.webp'), tag: 'Classic' },
]

// ===== MENU CATEGORIES =====
// Transcribed from the printed menu card (items 01-134). An item is either
// { name, price } or, when it comes in sizes, built with one of the helpers below,
// which gives it `sizes: [{ label, price }]` and `price` = the smallest size.
// `desc` is the card's own description, `note` the portion (e.g. "6 pcs").
const sized = (labels) => (name, prices, extra = {}) => ({
  name,
  price: prices[0],
  sizes: labels.map((label, i) => ({ label, price: prices[i] })),
  ...extra,
})
const soup = sized(['Single', 'Family'])
const wings = sized(['5 Pcs', '10 Pcs'])
const pizza = sized(['Small 8"', 'Medium 11"', 'Large 13"'])
const fries = sized(['Small', 'Large'])
const rice = sized(['Half', 'Full'])

export const categories = [
  {
    id: 'burgers',
    name: 'Burgers',
    emoji: '🍔',
    banner: img('burger.webp'),
    wide: true,
    items: [
      { name: 'Shami Burger', price: 280 },
      { name: 'Bun Plaster', price: 290 },
      { name: 'Patty Burger', price: 350 },
      { name: 'Chicken Fajita Burger', price: 380 },
      { name: 'Beef Patty Burger', price: 400 },
      { name: 'Zinger Burger', price: 460 },
      { name: 'Crispy Crunch Burger', price: 550 },
      { name: 'Grilled Chicken Burger', price: 550 },
      { name: 'Yum Pum Burger', price: 580 },
      { name: 'Texas Chicken Burger', price: 600 },
      { name: 'Zinger Tower Burger', price: 640 },
      { name: 'Mushrooms Melted Burger', price: 750 },
      { name: 'Classic Beef Burger', price: 750 },
      { name: 'Beef Fillet Cheese Burger', price: 899 },
      { name: 'Fish Burger (Seasonal)', price: 899 },
    ],
  },
  {
    id: 'pizza',
    name: 'Pizza',
    emoji: '🍕',
    banner: img('pizza.webp'),
    wide: true,
    items: [
      // Classic flavours
      pizza('Vegetarian Pizza', [600, 1050, 1350], { desc: 'Cheese, tomato, onion, bell pepper, sweetcorn, jalapeño, mushroom and olives.' }),
      pizza('Cheese Lover Pizza', [600, 1050, 1350], { desc: 'Our special pizza sauce, topped with lots of cheddar and mozzarella.' }),
      pizza('Pepperoni Pizza', [650, 1150, 1550], { desc: 'Topped with lots of cheese and pepperoni.' }),
      pizza('Tikka Pizza', [650, 1150, 1550], { desc: 'Chicken, cheese, olives, onion and capsicum.' }),
      pizza('Fajita Pizza', [650, 1150, 1550], { desc: 'Chicken, cheese, black olives, onion and tomato.' }),
      pizza('Mexican Pizza', [700, 1200, 1600], { desc: 'Chicken, cheese, bell pepper, onion, tomato, olives and jalapeño.' }),
      pizza('Chicken Supreme Pizza', [700, 1200, 1600], { desc: 'Chicken, onion, tomato, sweetcorn, capsicum, cheese and olives.' }),
      pizza('Peri Peri Pizza', [700, 1200, 1600], { desc: 'Chicken, jalapeño, onion, tomato, capsicum, cheese and olives, topped with special peri peri sauce.' }),
      // Special flavours
      pizza('Grill-X Special Pizza', [800, 1300, 1800], { desc: 'Chicken, cheese, pepperoni, olives, jalapeño, onion, tomato, bell pepper and sweetcorn.' }),
      pizza('Behari Kabab Pizza', [800, 1300, 1800], { desc: 'Chicken, cheese and special behari kabab with onion, bell pepper and olives.' }),
      pizza('Malai Boti Pizza', [800, 1300, 1800], { desc: 'Malai boti, cheese, tomato, mushroom, onion and olives.' }),
      pizza('Crown Crust Pizza', [800, 1300, 1800], { desc: 'Cheese, chicken, mushroom, olives, corn, capsicum, tomato and onion, with edges filled with seekh kabab.' }),
      pizza('Kabab Stuffer Pizza', [800, 1300, 1800], { desc: 'Chicken, cheese, onion, bell pepper, tomato and olives, with edges stuffed with seekh kabab.' }),
    ],
  },
  {
    id: 'steak',
    name: 'Steaks',
    emoji: '🥩',
    banner: img('steak.webp'),
    items: [
      { name: 'Chicken Jalapeno Steak', price: 1290, desc: 'Tender chicken breast smothered in creamy jalapeño sauce. Served with sautéed vegetables and mashed potato or french fries.' },
      { name: 'Chicken Parmesan', price: 1290, desc: 'Crispy breaded chicken breast topped with tomato sauce, covered with cheddar and parmesan, served with marinara noodles.' },
      { name: 'Tarragon Chicken', price: 1290, desc: 'Juicy chicken breast smothered in creamy tarragon sauce, served with fries and sautéed vegetables.' },
      { name: 'Moroccan Chicken', price: 1290, desc: 'Tender chicken breast cooked in creamy sambal sauce, served with mashed potatoes or french fries and vegetables.' },
      { name: 'Garlic Mushroom Chicken', price: 1290, desc: 'Marinated grilled chicken topped with creamy garlic mushroom sauce, served with sautéed vegetables and mashed potatoes or french fries.' },
      { name: 'Pepper Steak', price: 1290, desc: 'Tender chicken topped with our special black pepper sauce, served with sautéed vegetables and mashed potatoes or fries.' },
    ],
  },
  {
    id: 'stuffchicken',
    name: 'Stuffed Chicken',
    emoji: '🍗',
    banner: img('grilledchicken.webp'),
    items: [
      { name: 'Spicy Grilled Chicken', price: 1290, desc: 'Juicy chicken breast stuffed with jalapeños, olives and capsicum. Served with jalapeño sauce, mashed potatoes or french fries and sautéed vegetables.' },
      { name: 'Chicken à la Kiev', price: 1290, desc: 'Breaded, deep-fried boneless chicken breast with an oozing core of garlic butter and cheese. Served with crispy almond potato or french fries and sautéed vegetables.' },
    ],
  },
  {
    id: 'broast',
    name: 'Broast',
    emoji: '🍗',
    banner: 'images/menu/half-broast.webp',
    items: [
      { name: 'Quarter Broast', price: 700, desc: 'Leg, thigh, fries, dip sauce and 1 bun.' },
      { name: 'Half Broast', price: 1300, desc: '2 legs, 2 thighs, 1 bun, 1 fries and 2 dips.' },
      { name: 'Full Broast', price: 2500, desc: '4 legs, 4 thighs, 2 buns, 2 fries and 4 dips.' },
    ],
  },
  {
    id: 'wrap',
    name: 'Wraps & Rolls',
    emoji: '🌯',
    banner: img('wrap.webp'),
    wide: true,
    items: [
      { name: 'Chicken Shawarma', price: 280 },
      { name: 'Paratha Roll', price: 310 },
      { name: 'Chutney Roll', price: 320 },
      { name: 'Chicken & Cheese Shawarma', price: 330 },
      { name: 'Zinger Shawarma', price: 410 },
      { name: 'Zinger Paratha', price: 420 },
      { name: 'Zinger Wrap', price: 690 },
      { name: 'Nugget Wrap', price: 690 },
      { name: 'Crunchy Chicken Wrap', price: 690 },
      { name: 'Tortilla Wrap', price: 690 },
      { name: 'Shawarma Platter', price: 650 },
    ],
  },
  {
    id: 'sandwich',
    name: 'Sandwiches',
    emoji: '🥪',
    banner: img('sandwich.webp'),
    items: [
      { name: 'Chicken Sandwich', price: 330 },
      { name: 'Chicken Tikka Sandwich', price: 380 },
      { name: 'Grilled Chicken & Cheese Sandwich', price: 550 },
      { name: 'Classic Club Sandwich', price: 580 },
      { name: 'Oven Baked Sandwich', price: 780 },
    ],
  },
  {
    id: 'appetizer',
    name: 'Appetizers & Wings',
    emoji: '🔥',
    banner: img('wings.webp'),
    wide: true,
    items: [
      wings('Grilled Chicken Wings', [330, 640]),
      wings('Crispy Chicken Wings', [390, 760]),
      wings('Sesame Honey Wings', [500, 980]),
      wings('Sweet Chilli Wings', [500, 980]),
      { name: 'Chicken Nuggets with Fries', price: 420, note: '6 pcs' },
      { name: 'Chicken Tender Bites with Fries', price: 470, note: '5 pcs' },
      { name: 'Crispy Chicken Strips with Fries', price: 600, note: '5 pcs' },
      { name: 'Chef Special Dhaka Chicken', price: 600 },
      { name: 'Golden Crunch Tempura Prawns', price: 890, note: '4 pcs' },
      { name: 'Finger Fish', price: 1199, note: '6 pcs', desc: 'Served with fries and tartar sauce.' },
      { name: 'Fish Balls', price: 999, note: '6 pcs' },
      { name: 'Chicken Momos', price: 549, note: '6 pcs' },
      { name: 'Szechuan Momos', price: 649, note: '6 pcs' },
    ],
  },
  {
    id: 'pasta',
    name: 'Pasta',
    emoji: '🍝',
    banner: img('pasta.webp'),
    items: [
      { name: 'Penne Arrabiata', price: 750 },
      { name: 'Fettuccine Alfredo', price: 800 },
      { name: 'Spicy Fettuccine', price: 830 },
      { name: 'Special Crunchy Pasta', price: 830 },
    ],
  },
  {
    id: 'fries',
    name: 'Fries',
    emoji: '🍟',
    banner: img('fries.webp'),
    items: [
      fries('Plain Fries', [280, 430]),
      fries('Masala Fries', [300, 450]),
      fries('Garlic Mayo Fries', [400, 570]),
      fries('Pizza Fries', [450, 700]),
      fries('Loaded Fries', [500, 700]),
      { name: 'Zinger Loaded Fries', price: 800 },
    ],
  },
  {
    id: 'soup',
    name: 'Soups',
    emoji: '🍲',
    banner: img('soup.webp'),
    items: [
      soup('Chicken Corn Soup', [299, 999]),
      soup('Hot & Sour Soup', [299, 999]),
      soup('Spicy Dragon Soup', [349, 1149]),
      soup('Grill-X Special Soup', [399, 1199]),
    ],
  },
  {
    // The card calls this "Poultry with Rice". The same dishes are sold again under
    // Main Course without rice, so orders from here are tagged "(with rice)".
    id: 'chickenrice',
    name: 'Chicken with Rice',
    orderTag: 'with rice',
    items: [
      { name: 'Chicken with Hot Garlic Sauce', price: 599 },
      { name: 'Chicken Manchurian Delight', price: 649 },
      { name: 'Classic Black Pepper Chicken', price: 649 },
      { name: 'Kung Pao Chicken', price: 670 },
      { name: 'Chicken Teriyaki', price: 699, note: 'with plain rice' },
      { name: 'Special Mongolian Chicken', price: 699 },
      { name: 'Chicken Chilli Dry', price: 749 },
      { name: 'Thai Cashewnut Chicken', price: 749 },
    ],
  },
  {
    id: 'beefrice',
    name: 'Beef with Rice',
    orderTag: 'with rice',
    items: [
      { name: 'Beef with Black Pepper Sauce', price: 849 },
      { name: 'Crispy Beijing Beef', price: 899 },
      { name: 'Szechuan Beef Delight', price: 899 },
      { name: 'Beef Chilli Dry', price: 949 },
    ],
  },
  {
    id: 'seafoodrice',
    name: 'Seafood with Rice',
    orderTag: 'with rice',
    items: [
      { name: 'Kung Pao Fish', price: 1149 },
      { name: 'Fried Fish with Sweet Chilli Sauce', price: 1199 },
      { name: 'Fish with Hot Garlic Sauce', price: 1249 },
      { name: 'Grill-X Special Fish', price: 1299 },
      { name: 'Szechuan Style Prawns', price: 1199 },
      { name: 'Kung Pao Prawns', price: 1199 },
      { name: 'Chef Special Prawns', price: 1249 },
      { name: 'Hot Garlic Prawns', price: 1249 },
      { name: 'Prawns with Chilli Onion', price: 1299 },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    items: [
      rice('Garlic Fried Rice', [399, 599]),
      rice('Vegetable Fried Rice', [399, 599]),
      rice('Egg Fried Rice', [449, 749]),
      rice('Chicken Masala Rice', [499, 849]),
      rice('Chicken Fried Rice', [499, 849]),
      rice('Grill-X Special Rice', [549, 899]),
    ],
  },
  {
    id: 'maincourse',
    name: 'Main Course',
    items: [
      { name: 'Chicken Manchurian Delight', price: 949 },
      { name: 'Kung Pao Chicken', price: 999 },
      { name: 'Classic Black Pepper Chicken', price: 999 },
      { name: 'Special Chicken Mongolian', price: 999 },
      { name: 'Thai Cashewnut Chicken', price: 1049 },
      { name: 'Hot Garlic Chicken', price: 1099 },
      { name: 'Chicken Teriyaki', price: 1099 },
      { name: 'Chicken Chilli Dry', price: 1099 },
    ],
  },
  {
    id: 'beef',
    name: 'Beef',
    items: [
      { name: 'Beef with Black Pepper Sauce', price: 1549 },
      { name: 'Szechuan Beef Delights', price: 1599 },
      { name: 'Crispy Beijing Beef', price: 1799 },
      { name: 'Beef Chilli Dry', price: 1799 },
    ],
  },
  {
    id: 'seafood',
    name: 'Seafood',
    items: [
      { name: 'Fried Fish with Sweet Chilli Sauce', price: 1799 },
      { name: 'Kung Pao Fish', price: 1799 },
      { name: 'Fish with Hot Garlic Sauce', price: 1849 },
      { name: 'Grill-X Special Fish', price: 1899 },
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    emoji: '🍜',
    banner: img('chowmein.webp'),
    items: [
      { name: 'Vegetable Chowmein', price: 649 },
      { name: 'Chicken Chowmein', price: 749 },
      { name: 'Shanghai Noodles', price: 849 },
      { name: 'Grill-X Special Chowmein', price: 849 },
    ],
  },
]

// ===== EXTRAS (items 130-134) =====
// Listed at the end of the full menu so they can be ordered by themselves, and
// offered as add-ons on the dishes they suit (see addonsFor).
export const extras = {
  id: 'extras',
  name: 'Extras',
  items: [
    { name: 'Dip Sauce', price: 80 },
    { name: 'Cheese Slice', price: 70 },
    { name: 'Shawarma Bread', price: 60 },
    { name: 'Extra Egg', price: 50 },
    { name: 'Zinger Piece', price: 290 },
  ],
}
export const extrasImg = card('dips')

const X = {
  fries: { id: 'side-fries', name: 'Side Order Fries', price: 80 }, // printed under Burger and Sandwich
  dip: { id: 'dip', name: 'Dip Sauce', price: 80 },
  cheese: { id: 'cheese', name: 'Cheese Slice', price: 70 },
  bread: { id: 'bread', name: 'Shawarma Bread', price: 60 },
  egg: { id: 'egg', name: 'Extra Egg', price: 50 },
  zinger: { id: 'zinger', name: 'Zinger Piece', price: 290 },
}
const TOPPING = [150, 200, 250] // pizza "Extra Topping", by size
const WOK = new Set(['chickenrice', 'beefrice', 'seafoodrice', 'rice', 'maincourse', 'beef', 'seafood', 'noodles'])
/** True for the Chinese sections (rice, noodles and the wok dishes). */
export const isWok = (catId) => WOK.has(catId)
/** Add-ons offered in the item dialog for a dish of this section (and pizza size). */
export const addonsFor = (catId, sizeIdx = 0) => {
  if (catId === 'extras') return []
  if (catId === 'pizza') {
    return [
      { id: 'top-chicken', name: 'Extra Chicken Topping', price: TOPPING[sizeIdx] },
      { id: 'top-cheese', name: 'Extra Cheese Topping', price: TOPPING[sizeIdx] },
      X.dip,
    ]
  }
  if (catId === 'burgers') return [X.fries, X.cheese, X.egg, X.zinger, X.dip]
  if (catId === 'sandwich') return [X.fries, X.cheese, X.egg, X.dip]
  if (catId === 'wrap') return [X.bread, X.cheese, X.dip]
  if (WOK.has(catId)) return [X.egg, X.dip]
  return [X.dip]
}

// ===== PRICE + ORDER HELPERS =====
/** "Rs. 750", or "from Rs. 600" when the dish comes in sizes. */
export const priceLabel = (item) => (item.sizes ? 'from ' : '') + fmtPrice(item.price)
/** `Small 8" 600 · Medium 11" 1,050 · Large 13" 1,350`, or '' for single-price dishes. */
export const sizesLine = (item) => (item.sizes ? item.sizes.map((s) => `${s.label} ${num(s.price)}`).join(' · ') : '')
const sectionOf = (catId) => (catId === 'extras' ? extras : categories.find((c) => c.id === catId))
/** What the item dialog needs to put this dish in the cart. */
export const orderItem = (catId, item) => {
  const tag = sectionOf(catId)?.orderTag
  return {
    id: `${catId}-${item.name}`,
    cat: catId,
    name: tag ? `${item.name} (${tag})` : item.name,
    price: item.price,
    sizes: item.sizes,
    desc: item.desc,
    note: item.note,
  }
}

// ===== HOME SHOWCASE (scroll-driven dish carousel) =====
// Prices are looked up from `categories` so they can never drift from the menu.
const itemOf = (catId, name) => {
  const item = categories.find((c) => c.id === catId)?.items.find((i) => i.name === name)
  if (!item) throw new Error(`menu item not found: ${catId} / ${name}`)
  return item
}
const priceOf = (catId, name) => itemOf(catId, name).price
// Trimmed to the visible food, so every dish centres properly wherever it's shown.
const cut = (name) => 'images/platter/cut-' + name + '.webp'

export const showcase = [
  { cat: 'burgers', name: 'Classic Beef Burger', line1: 'Classic Beef', line2: 'Burger', word: 'Burger', img: cut('hero'), particles: 'burger',
    desc: 'A thick beef patty off the flame, crisp lettuce, tomato and melted cheese in a toasted bun.' },
  { cat: 'burgers', name: 'Zinger Tower Burger', line1: 'Zinger', line2: 'Tower', word: 'Zinger', img: cut('broast'), particles: 'zinger',
    desc: 'Crunchy zinger fillets stacked tall with slaw and our house sauce dripping down the sides.' },
  { cat: 'pizza', name: 'Chicken Supreme Pizza', line1: 'Chicken', line2: 'Supreme', word: 'Pizza', img: cut('supreme'), particles: 'pizza',
    desc: 'Chicken chunks, peppers and red onion over a blanket of melted cheese, pulled from the oven bubbling hot.' },
  { cat: 'steak', name: 'Chicken Jalapeno Steak', line1: 'Jalapeño', line2: 'Steak', word: 'Steak', img: cut('jalapeno'), particles: 'steak',
    desc: 'Chicken steak seared over open flame with charred chillies and spring onion.' },
  { cat: 'appetizer', name: 'Grilled Chicken Wings', line1: 'Grilled Chicken', line2: 'Wings', word: 'Wings', img: cut('wings'), particles: 'wings',
    desc: 'Charred on the grill, finished with fresh rosemary. The starter that never stays on the plate.' },
  { cat: 'sandwich', name: 'Classic Club Sandwich', line1: 'Classic', line2: 'Club', word: 'Club', img: cut('club'), particles: 'club',
    desc: 'Triple-decker club, stacked and quartered, with fresh lettuce and tomato.' },
  { cat: 'fries', name: 'Loaded Fries', line1: 'Loaded', line2: 'Fries', word: 'Fries', img: cut('fries'), particles: 'fries',
    desc: 'Golden fries buried under sauce, cheese and toppings. Made for sharing, rarely shared.' },
  { cat: 'pasta', name: 'Penne Arrabiata', line1: 'Penne', line2: 'Arrabiata', word: 'Penne', img: cut('pasta'), particles: 'pasta',
    desc: 'Penne tossed in a fiery tomato arrabiata with fresh herbs on top.' },
].map((d) => ({ ...d, item: itemOf(d.cat, d.name), price: priceOf(d.cat, d.name) }))

// ===== "MADE FOR THE WHOLE TABLE" list =====
export const tableMenu = [
  { cat: 'burgers', name: 'Zinger Burger', note: 'Crispy fillet, soft bun, house sauce', img: img('burger.webp') },
  { cat: 'pizza', name: 'Tikka Pizza', note: 'Spiced tikka chunks on a cheesy base', img: img('pizza.webp') },
  { cat: 'wrap', name: 'Paratha Roll', note: 'Flaky paratha, rolled fresh to order', img: 'images/menu/paratha-roll.webp' },
  { cat: 'broast', name: 'Quarter Broast', note: 'Crunchy, perfectly spiced broasted chicken', img: 'images/menu/quarter-broast.webp' },
  { cat: 'stuffchicken', name: 'Spicy Grilled Chicken', note: 'Slow-grilled till golden and juicy', img: img('grilledchicken.webp') },
  { cat: 'appetizer', name: 'Sesame Honey Wings', note: 'Sticky, sweet and showered in sesame', img: img('wings.webp') },
  { cat: 'noodles', name: 'Chicken Chowmein', note: 'Wok-tossed with that street-style char', img: img('chowmein.webp') },
  { cat: 'fries', name: 'Garlic Mayo Fries', note: 'Golden fries, garlic mayo drizzle', img: img('fries.webp') },
].map((d) => ({ ...d, item: itemOf(d.cat, d.name), price: priceOf(d.cat, d.name), img: photoOf(d.name, d.cat) || d.img }))

export const totalDishes = categories.reduce((n, c) => n + c.items.length, 0)
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
/** How many sections the menu has, spelled out ("nineteen"). */
export const sectionsWord = WORDS[categories.length] || String(categories.length)


// ===== CATEGORY HERO SHOW =====
// Every category page opens with its own dish "served" on the stage. `enter` picks
// a different entrance so no two pages feel the same.
export const catShow = {
  burgers: { cut: cut('hero'), parts: 'burger', word: 'Burgers', enter: 'drop', tagline: 'Flame-grilled patties, toasted buns, stacked high and served hot.' },
  pizza: { cut: cut('supreme'), parts: 'pizza', word: 'Pizza', enter: 'spin', tagline: 'Hand-stretched and loaded edge to edge, pulled from the oven bubbling.' },
  steak: { cut: cut('jalapeno'), tile: 'images/menu-cut/steak-tile.webp', parts: 'steak', word: 'Steaks', enter: 'zoom', tagline: 'Chicken steaks seared over open flame and finished with signature sauces.' },
  stuffchicken: { cut: cut('grilledchicken'), tile: 'images/menu-cut/stuffed-chicken-tile.webp', parts: 'steak', word: 'Grilled', enter: 'sizzle', tagline: 'Chicken breast stuffed with a cheesy herb filling, grilled till golden and juicy.' },
  broast: { cut: cut('crispy'), tile: 'images/menu-cut/broast.webp', parts: 'zinger', word: 'Broast', enter: 'bounce', tagline: 'Crispy, crunchy, perfectly spiced broasted chicken.' },
  wrap: { cut: cut('shawarma'), tile: 'images/menu-cut/paratha-roll.webp', parts: 'club', word: 'Wraps', enter: 'slide', tagline: 'Shawarmas, parathas and tortilla wraps, rolled fresh to order.' },
  sandwich: { cut: cut('club'), tile: 'images/menu-cut/oven-baked-sandwich.webp', parts: 'club', word: 'Sandwich', enter: 'flip', tagline: 'Grilled, clubbed and oven-baked. Stacked sandwiches done right.' },
  appetizer: { cut: cut('wings'), tile: 'images/menu-cut/sesame-honey-wings.webp', parts: 'wings', word: 'Wings', enter: 'swing', tagline: 'Wings, tenders and crispy strips. The starters that never last.' },
  pasta: { cut: cut('pasta'), parts: 'pasta', word: 'Pasta', enter: 'swirl', tagline: 'Creamy, spicy and crunchy pastas, tossed to order.' },
  fries: { cut: cut('masalafries'), parts: 'fries', word: 'Fries', enter: 'burst', tagline: 'Plain, masala or fully loaded. Golden, crisp and made to share.' },
  soup: { cut: card('soup'), parts: 'wok', word: 'Soups', enter: 'rise', tagline: 'Warm, hearty bowls to start your feast, in single or family size.' },
  chickenrice: { cut: card('chicken-rice'), parts: 'wok', word: 'Chicken', enter: 'bounce', tagline: 'Wok-tossed chicken in our house sauces, served with rice. A full meal on one plate.' },
  beefrice: { cut: card('beef-rice'), parts: 'wok', word: 'Beef', enter: 'zoom', tagline: 'Tender beef, seared in the wok and sauced, served with rice.' },
  seafoodrice: { cut: card('prawn-rice'), parts: 'wok', word: 'Prawns', enter: 'swirl', tagline: 'Fish and prawns in bold Chinese sauces, served with rice.' },
  rice: { cut: card('fried-rice'), parts: 'rice', word: 'Rice', enter: 'burst', tagline: 'Fried rice straight from the wok, in half or full portions.' },
  maincourse: { cut: card('chicken-main'), parts: 'wok', word: 'Mains', enter: 'sizzle', tagline: 'Chinese chicken classics from the wok, made for the middle of the table.' },
  beef: { cut: card('beef-main'), parts: 'wok', word: 'Szechuan', enter: 'drop', tagline: 'Beef with peppers and onions, tossed over a roaring flame.' },
  seafood: { cut: card('fish-main'), parts: 'wok', word: 'Seafood', enter: 'slide', tagline: 'Crisp fried fish, finished in sweet chilli, kung pao or hot garlic sauce.' },
  noodles: { cut: cut('chowmein'), parts: 'pasta', word: 'Noodles', enter: 'toss', tagline: 'Wok-tossed noodles with that street-style char.' },
}

// ===== COLOUR MOODS =====
// Each section has its own light: the home table washes the whole screen in
// it when that dish comes round, and category pages reuse it.
// bg = base colour, glow = "r,g,b" of the light, ink = tint of the giant word.
/** The section's signature picture: the hand-picked tile photo if there is one. */
export const showImg = (id) => catShow[id].tile || catShow[id].cut

export const catTheme = {
  burgers: { bg: '#1f0f05', glow: '255,122,26', ink: '#ffc247' },
  pizza: { bg: '#5a100c', glow: '255,92,60', ink: '#ffe2b8', pattern: 'gingham' },
  steak: { bg: '#140d0b', glow: '255,77,31', ink: '#ff9a5a' },
  stuffchicken: { bg: '#2a1405', glow: '255,150,60', ink: '#ffd28a' },
  broast: { bg: '#3a2104', glow: '255,184,51', ink: '#ffe6a3' },
  wrap: { bg: '#171d0d', glow: '190,205,100', ink: '#eef3c4' },
  sandwich: { bg: '#26160c', glow: '232,162,90', ink: '#ffe0b8' },
  appetizer: { bg: '#4a170a', glow: '255,120,40', ink: '#ffd877' },
  pasta: { bg: '#3d0b12', glow: '255,90,74', ink: '#ffd0c0' },
  fries: { bg: '#3d2905', glow: '255,200,61', ink: '#fff1c4' },
  soup: { bg: '#3a1a05', glow: '255,150,40', ink: '#ffe0b0' },
  chickenrice: { bg: '#3a0d08', glow: '255,84,48', ink: '#ffd2a8' },
  beefrice: { bg: '#24100a', glow: '214,96,52', ink: '#f2c79c' },
  seafoodrice: { bg: '#3a1608', glow: '255,138,64', ink: '#ffe0c2' },
  rice: { bg: '#2c2206', glow: '240,200,90', ink: '#fff0c0' },
  maincourse: { bg: '#40100a', glow: '255,70,40', ink: '#ffc9a8' },
  beef: { bg: '#1c0d0a', glow: '200,70,45', ink: '#f0b596' },
  seafood: { bg: '#0f1d1c', glow: '90,190,170', ink: '#d6f3ea' },
  noodles: { bg: '#2e1208', glow: '255,110,50', ink: '#ffc9a0' },
}

// ===== HOME: THE TABLE =====
// Cut-outs trimmed to their visible edges, so each dish sits right on its plate.
const pcut = (name) => 'images/platter/cut-' + name + '.webp'
// Eight signature dishes on the rotating marble table. Clicking the front
// plate opens that dish's section.
export const platterDishes = [
  { cat: 'burgers', name: 'Classic Beef Burger', word: 'Burger', img: pcut('hero'), plate: 'white', parts: 'burger', seat: 0.2,
    desc: 'Thick beef patty off the open flame, crisp lettuce, tomato and melted cheese in a toasted bun.' },
  { cat: 'pizza', name: 'Chicken Supreme Pizza', word: 'Pizza', img: pcut('supreme'), plate: 'copper', parts: 'pizza',
    desc: 'Chicken, peppers and red onion over a blanket of cheese, pulled from the oven still bubbling.' },
  { cat: 'steak', name: 'Garlic Mushroom Chicken', word: 'Steak', img: 'images/menu-cut/steak-tile.webp', plate: 'black', parts: 'steak',
    desc: 'Grilled chicken under a creamy garlic mushroom sauce, with sautéed vegetables and potatoes.' },
  { cat: 'appetizer', name: 'Sesame Honey Wings', word: 'Wings', img: 'images/menu-cut/sesame-honey-wings.webp', plate: 'white', parts: 'wings',
    desc: 'Sticky honey-glazed wings, showered in toasted sesame.' },
  { cat: 'fries', name: 'Masala Fries', word: 'Fries', img: pcut('masalafries'), plate: 'black', parts: 'fries',
    desc: 'Golden fries tossed in house masala. Crunchy, spicy, impossible to share.' },
  { cat: 'pasta', name: 'Penne Arrabiata', word: 'Pasta', img: pcut('pasta'), plate: 'white', parts: 'pasta', mask: 'radial-gradient(52% 56% at 50% 46%, #000 72%, transparent 100%)',
    desc: 'Penne in a fiery tomato arrabiata, finished with fresh herbs.' },
  { cat: 'wrap', name: 'Paratha Roll', word: 'Wraps', img: 'images/menu-cut/paratha-roll.webp', plate: 'copper', parts: 'club',
    desc: 'Spiced chicken and chutney rolled in a flaky, golden paratha.' },
  { cat: 'sandwich', name: 'Classic Club Sandwich', word: 'Sandwich', img: pcut('club'), plate: 'black', parts: 'club',
    desc: 'Triple-decker club, stacked and quartered, with fresh lettuce and tomato.' },
].map((d) => ({ ...d, item: itemOf(d.cat, d.name), price: priceOf(d.cat, d.name) }))
