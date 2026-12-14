// All business facts live here so the owner can correct them in one place.
// Sources: customer-supplied brief + photographs of the in-shop menu board and leaflet,
// the shop sign, and public listings. See RESEARCH.md for confidence levels.

export const BUSINESS = {
  name: 'Baba Ganoush Kitchen',
  tagline: 'Jerusalem Falafel',
  phoneDisplay: '0117 955 6655',
  phoneHref: 'tel:+441179556655',
  addressLines: ['81 St Nicholas Road', 'St Paul’s, Bristol', 'BS2 9JJ'],
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=81+St+Nicholas+Road%2C+St+Pauls%2C+Bristol+BS2+9JJ',
  instagram: 'https://www.instagram.com/babaganoushkitchen/',
  instagramHandle: '@babaganoushkitchen',
  facebook: 'https://www.facebook.com/babaganoushbristol/',
  deliveroo: 'https://deliveroo.co.uk/menu/bristol/st-paul\'s/baba-ganoush-kitchen',
};

// HOURS_NEED_CONFIRMING: supplied by the client as Tue–Sun 12–3pm, Monday closed.
// Several third-party listings disagree (some show 8pm closing Thu–Fri), so the page asks people to call.
export const HOURS = [
  { day: 'Monday', time: null },
  { day: 'Tuesday', time: '12pm – 3pm' },
  { day: 'Wednesday', time: '12pm – 3pm' },
  { day: 'Thursday', time: '12pm – 3pm' },
  { day: 'Friday', time: '12pm – 3pm' },
  { day: 'Saturday', time: '12pm – 3pm' },
  { day: 'Sunday', time: '12pm – 3pm' },
];

// PRICES_NOT_VERIFIED: leave price as null until the owner confirms. The UI only shows a price when set.
export const MENU = [
  {
    id: 'wraps',
    label: 'Wraps',
    blurb:
      'Rolled in Lebanese flatbread with salad, pickles, tahini and our homemade chilli sauce. Large or small, your call.',
    items: [
      { name: 'Falafel', desc: 'Our top seller. Freshly made Jerusalem falafel, rolled up warm.', price: null },
      { name: 'Mixed vegetable', desc: 'Cauliflower, potato and aubergine.', price: null },
      { name: 'Halloumi', desc: 'Generous, chunky slices of fried halloumi.', tag: 'Vegetarian', price: null },
      { name: 'Everything', desc: 'Falafel, mixed vegetables and halloumi, all in one wrap.', tag: 'Vegetarian', price: null },
    ],
    note: 'Fancy halloumi in your falafel wrap? Just ask.',
  },
  {
    id: 'mezze',
    label: 'Mezze',
    blurb: 'Every mezze comes with falafel, tahini, homemade chilli sauce, pickles and toasted flatbread.',
    items: [
      { name: 'Jerusalem mezze', desc: 'Baba ganoush, spicy potatoes, dolmados, falafel and salad.', tag: 'Vegan', price: null },
      { name: 'Beirut mezze', desc: 'Hummus, moussaka, kushari, falafel and salad.', tag: 'Vegan', price: null },
      { name: 'Full vegan mezze', desc: 'Every dish from both mezze, spread across the table. For two or more.', tag: 'Vegan', price: null },
    ],
    note: 'Vegetarian? Add halloumi to any mezze.',
  },
  {
    id: 'plates',
    label: 'Boxes & plates',
    blurb: 'For when you know exactly what you want.',
    items: [
      { name: 'Falafel salad box or plate', desc: 'Six falafel, salad, pickles and bread, with homemade tahini and chilli sauce.', price: null },
      { name: 'Hummus', desc: 'A portion on its own.', price: null },
      { name: 'Baba ganoush', desc: 'Smoky aubergine, the one we’re named after.', price: null },
      { name: 'Falafel', desc: 'By the portion.', price: null },
      { name: 'Halloumi', desc: 'By the portion.', tag: 'Vegetarian', price: null },
      { name: 'Spicy potatoes', desc: 'By the portion.', price: null },
      { name: 'Dolmados', desc: 'Stuffed vine leaves, by the portion.', price: null },
    ],
    note: null,
  },
  {
    id: 'sips',
    label: 'Sips & sweets',
    blurb: 'Something to wash it down, and something to finish.',
    items: [
      { name: 'Fresh juice', desc: 'Ask what’s on at the counter.', price: null },
      { name: 'Organic coffee', desc: 'Hot and proper.', price: null },
      { name: 'Baklava', desc: 'The sweet finish.', price: null },
    ],
    note: null,
  },
];

export const TICKER = ['Falafel', 'Hummus', 'Baba ganoush', 'Dolmados', 'Halloumi', 'Fresh juice', 'Baklava'];

export const PRESS = [
  {
    label: 'Bristol24/7 restaurant review',
    href: 'https://www.bristol247.com/food-and-drink/restaurants/baba-ganoush-restaurant-review',
  },
  {
    label: 'National Geographic Travel’s Bristol guide',
    href: 'https://www.nationalgeographic.com/travel/article/guide-bristol-south-west-uk-city-indie-spirit',
  },
  {
    label: 'Tripadvisor reviews',
    href: 'https://www.tripadvisor.co.uk/Restaurant_Review-g186220-d12073200-Reviews-Baba_Ganoush_Kitchen_Jerusalem_Falafel-Bristol_England.html',
  },
];
