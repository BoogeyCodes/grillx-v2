// ===== BRAND =====
export const brand = {
  name: 'Grill X',
  tagline: 'Where Great Food Meets Great Moments',
  badge: 'By AW',
  phone: '03004002687',
  phoneRaw: '03004002687',
  whatsapp: '923004002687',
  whatsappDisplay: '03004002687',
  timing: 'Open Daily · till 3 AM',
}

export const fmtPrice = (n) => 'Rs. ' + Number(n).toLocaleString('en-PK')

const img = (name) => 'images/food/' + name

// ===== REAL DISH PHOTOS (from grillxofficial.com.pk, resized to WebP) =====
const slugify = (s) => s.toLowerCase().replace(/à/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const PHOTOS = new Set(['beef-patty-burger', 'behari-kabab-pizza', 'broast', 'bun-plaster', 'cheese-lover-pizza', 'chicken-a-la-kiev', 'chicken-cheese-shawarma', 'chicken-chowmein', 'chicken-corn-soup', 'chicken-fajita-burger', 'chicken-jalapeno-steak', 'chicken-mushroom-steak', 'chicken-nuggets-with-fries', 'chicken-parmesan', 'chicken-pepper-steak', 'chicken-sandwich', 'chicken-shawarma', 'chicken-supreme-pizza', 'chicken-tenders-with-fries', 'chicken-tikka-sandwich', 'chutney-roll', 'classic-beef-burger', 'classic-club-sandwich', 'crispy-chicken-strips-with-fries', 'crispy-chicken-wings', 'crispy-crunch-burger', 'crown-crust-pizza', 'fajita-pizza', 'fettuccine-alfredo', 'fish-burger-seasonal', 'fish-chips-seasonal', 'garlic-chicken-mushroom-steak', 'garlic-mayo-fries', 'grill-x-special-pizza', 'grilled-chicken-burger', 'grilled-chicken-cheese-sandwich', 'grilled-chicken-wings', 'hot-sour-soup', 'kabab-stuffer-pizza', 'loaded-fries', 'malai-boti-pizza', 'masala-fries', 'mexican-pizza', 'moroccan-chicken-steak', 'nugget-wrap', 'oven-baked-sandwich', 'paratha-roll', 'patty-burger', 'penne-arrabiata', 'peri-peri-pizza', 'pizza-fries', 'plain-fries', 'sesame-honey-wings', 'shami-burger', 'shawarma-platter', 'special-crunchy-pasta', 'spicy-fettuccine', 'spicy-grilled-chicken', 'sweet-chilli-wings', 'tarragon-chicken-steak', 'texas-chicken-burger', 'tikka-pizza', 'tortilla-wrap', 'vegetable-chowmein', 'vegetarian-pizza', 'yum-pum-burger', 'zinger-burger', 'zinger-paratha', 'zinger-shawarma', 'zinger-tower-burger', ])
/** Real photo for a menu item, or null when the restaurant has none. */
// A few source photos are unusable (hands in shot, wrong dish, extreme close-ups);
// those dishes borrow the photo of the closest dish on the menu.
const PHOTO_ALIAS = {
  'chicken-fajita-burger': 'grilled-chicken-burger',
  'chicken-cheese-shawarma': 'chicken-shawarma',
  'chicken-tikka-sandwich': 'chicken-sandwich',
  'chicken-pepper-steak': 'steak-sizzler', // source photo carried a stock watermark
}
export const photoOf = (name) => {
  const slug = slugify(name)
  return PHOTOS.has(slug) ? 'images/menu/' + (PHOTO_ALIAS[slug] || slug) + '.webp' : null
}
// Background-removed versions (rembg, local) so dishes can stand on the spinning
// tables. Three photos didn't cut cleanly and are left out.
const NO_CUT = new Set(['chicken-fajita-burger', 'chicken-tikka-sandwich', 'yum-pum-burger'])
export const cutOf = (name) => (PHOTOS.has(slugify(name)) && !NO_CUT.has(slugify(name)) ? 'images/menu-cut/' + slugify(name) + '.webp' : null)

// ===== BRANCH (single location) =====
export const branches = [
  {
    id: 'parkview',
    name: 'Park View City',
    address: '83, Rose Commercial, Park View City, Lahore',
    phone: '03004002687',
    whatsapp: '923004002687',
  },
]

// ===== ADD-ONS =====
export const addonOptions = [
  { id: 'cheese', name: 'Extra Cheese', price: 100 },
  { id: 'dip', name: 'Dip Sauce', price: 80 },
  { id: 'fries', name: 'Add Plain Fries', price: 280 },
  { id: 'masala-fries', name: 'Add Masala Fries', price: 300 },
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
      { name: 'Classic Beef Burger', price: 690 },
      { name: 'Fish Burger (Seasonal)', price: 750 },
    ],
  },
  {
    id: 'pizza',
    name: 'Pizza',
    emoji: '🍕',
    banner: img('pizza.webp'),
    wide: true,
    items: [
      { name: 'Vegetarian Pizza', price: 600 },
      { name: 'Cheese Lover Pizza', price: 600 },
      { name: 'Tikka Pizza', price: 650 },
      { name: 'Fajita Pizza', price: 650 },
      { name: 'Mexican Pizza', price: 700 },
      { name: 'Chicken Supreme Pizza', price: 700 },
      { name: 'Peri Peri Pizza', price: 700 },
      { name: 'Grill-X Special Pizza', price: 800 },
      { name: 'Behari Kabab Pizza', price: 800 },
      { name: 'Malai Boti Pizza', price: 800 },
      { name: 'Crown Crust Pizza', price: 800 },
      { name: 'Kabab Stuffer Pizza', price: 800 },
    ],
  },
  {
    id: 'steak',
    name: 'Steaks',
    emoji: '🥩',
    banner: img('steak.webp'),
    items: [
      { name: 'Chicken Jalapeno Steak', price: 1290 },
      { name: 'Chicken Parmesan', price: 1290 },
      { name: 'Tarragon Chicken Steak', price: 1290 },
      { name: 'Moroccan Chicken Steak', price: 1290 },
      { name: 'Garlic Chicken Mushroom Steak', price: 1290 },
      { name: 'Chicken Mushroom Steak', price: 1290 },
      { name: 'Chicken Pepper Steak', price: 1290 },
    ],
  },
  {
    id: 'stuffchicken',
    name: 'Stuffed Chicken',
    emoji: '🍗',
    banner: img('grilledchicken.webp'),
    items: [
      { name: 'Spicy Grilled Chicken', price: 1290 },
      { name: 'Chicken à la Kiev', price: 1290 },
    ],
  },
  {
    id: 'broast',
    name: 'Broast',
    emoji: '🍗',
    banner: img('broast.webp'),
    items: [{ name: 'Broast', price: 700 }],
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
      { name: 'Shawarma Platter', price: 650 },
      { name: 'Zinger Wrap', price: 690 },
      { name: 'Nugget Wrap', price: 690 },
      { name: 'Crunchy Chicken Wrap', price: 690 },
      { name: 'Tortilla Wrap', price: 690 },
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
      { name: 'Grilled Chicken Wings', price: 330 },
      { name: 'Crispy Chicken Wings', price: 390 },
      { name: 'Sesame Honey Wings', price: 500 },
      { name: 'Sweet Chilli Wings', price: 500 },
      { name: 'Chicken Nuggets with Fries', price: 420 },
      { name: 'Chicken Tenders with Fries', price: 470 },
      { name: 'Crispy Chicken Strips with Fries', price: 600 },
      { name: 'Fish & Chips (Seasonal)', price: 980 },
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
    id: 'chowmein',
    name: 'Chowmein',
    emoji: '🍜',
    banner: img('chowmein.webp'),
    items: [
      { name: 'Chicken Chowmein', price: 680 },
      { name: 'Vegetable Chowmein', price: 600 },
    ],
  },
  {
    id: 'fries',
    name: 'Fries',
    emoji: '🍟',
    banner: img('fries.webp'),
    items: [
      { name: 'Plain Fries', price: 280 },
      { name: 'Masala Fries', price: 300 },
      { name: 'Garlic Mayo Fries', price: 400 },
      { name: 'Pizza Fries', price: 450 },
      { name: 'Loaded Fries', price: 500 },
    ],
  },
  {
    id: 'soup',
    name: 'Soups',
    emoji: '🍲',
    banner: img('soup.webp'),
    items: [
      { name: 'Chicken Corn Soup', price: 280 },
      { name: 'Hot & Sour Soup', price: 290 },
    ],
  },
]

// ===== HOME SHOWCASE (scroll-driven dish carousel) =====
// Prices are looked up from `categories` so they can never drift from the menu.
const priceOf = (catId, name) => {
  const item = categories.find((c) => c.id === catId)?.items.find((i) => i.name === name)
  if (!item) throw new Error(`menu item not found: ${catId} / ${name}`)
  return item.price
}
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
].map((d) => ({ ...d, price: priceOf(d.cat, d.name) }))

// ===== "MADE FOR THE WHOLE TABLE" list =====
export const tableMenu = [
  { cat: 'burgers', name: 'Zinger Burger', note: 'Crispy fillet, soft bun, house sauce', img: img('burger.webp') },
  { cat: 'pizza', name: 'Tikka Pizza', note: 'Spiced tikka chunks on a cheesy base', img: img('pizza.webp') },
  { cat: 'wrap', name: 'Paratha Roll', note: 'Flaky paratha, rolled fresh to order', img: 'images/menu/paratha-roll.webp' },
  { cat: 'broast', name: 'Broast', note: 'Crunchy, perfectly spiced broasted chicken', img: img('broast.webp') },
  { cat: 'stuffchicken', name: 'Spicy Grilled Chicken', note: 'Slow-grilled till golden and juicy', img: img('grilledchicken.webp') },
  { cat: 'appetizer', name: 'Sesame Honey Wings', note: 'Sticky, sweet and showered in sesame', img: img('wings.webp') },
  { cat: 'chowmein', name: 'Chicken Chowmein', note: 'Wok-tossed with that street-style char', img: img('chowmein.webp') },
  { cat: 'fries', name: 'Garlic Mayo Fries', note: 'Golden fries, garlic mayo drizzle', img: img('fries.webp') },
].map((d) => ({ ...d, price: priceOf(d.cat, d.name), img: photoOf(d.name) || d.img }))

export const totalDishes = categories.reduce((n, c) => n + c.items.length, 0)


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
  chowmein: { cut: cut('chowmein'), parts: 'pasta', word: 'Chowmein', enter: 'toss', tagline: 'Wok-tossed noodles with that street-style char.' },
  fries: { cut: cut('masalafries'), parts: 'fries', word: 'Fries', enter: 'burst', tagline: 'Plain, masala or fully loaded. Golden, crisp and made to share.' },
  soup: { cut: cut('soup'), parts: 'pasta', word: 'Soups', enter: 'rise', tagline: 'Warm, hearty bowls to start your feast.' },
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
  chowmein: { bg: '#2e1208', glow: '255,110,50', ink: '#ffc9a0' },
  fries: { bg: '#3d2905', glow: '255,200,61', ink: '#fff1c4' },
  soup: { bg: '#3a1a05', glow: '255,150,40', ink: '#ffe0b0' },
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
  { cat: 'steak', name: 'Chicken Mushroom Steak', word: 'Steak', img: 'images/menu-cut/chicken-mushroom-steak.webp', plate: 'black', parts: 'steak',
    desc: 'Flame-grilled chicken steak in a creamy mushroom sauce, served with sides.' },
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
].map((d) => ({ ...d, price: priceOf(d.cat, d.name) }))
