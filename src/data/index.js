export const navItems = [
  {
    label: 'Home',
    icon: 'bx bx-home-alt-2',
    activeIcon: 'bx bxs-folder-open',
    inactiveIcon: 'bx bxs-folder',
  },
  {
    label: 'iPhone',
    icon: 'bx bx-mobile-alt',
    activeIcon: 'bx bxs-folder-open',
    inactiveIcon: 'bx bxs-folder',
  },
  {
    label: 'MacBook',
    icon: 'bx bx-laptop',
    activeIcon: 'bx bxs-folder-open',
    inactiveIcon: 'bx bxs-folder',
  },
  {
    label: 'Watch',
    icon: 'bx bxs-watch-alt',
    activeIcon: 'bx bxs-folder-open',
    inactiveIcon: 'bx bxs-folder',
  },
  {
    label: 'iMac',
    icon: 'bx bx-desktop',
    activeIcon: 'bx bxs-folder-open',
    inactiveIcon: 'bx bxs-folder',
  },
]

export const items = [
  { label: 'iPhone', img: 'images/iphone.webp', pageIndex: 1 },
  { label: 'MacBook', img: 'images/macbook.webp', pageIndex: 2 },
  { label: 'Smart Watch', img: 'images/watch.webp', pageIndex: 3 },
  { label: 'iMac', img: 'images/imac.webp', pageIndex: 4 },
]

export const iphoneModels = [
  {
    name: 'iPhone 16 Pro Max',
    description: 'The ultimate iPhone.',
    price: 'From $1,099',
    img: 'images/iphone16-pro-max.webp',
  },
  {
    name: 'iPhone 16 Plus',
    description: 'A total powerhouse.',
    price: 'From $799',
    img: 'images/iphone16-plus.webp',
  },
  {
    name: 'iPhone 16',
    description: 'As amazing as ever.',
    price: 'From $799',
    img: 'images/iphone16.webp',
  },
]

export const macbookModels = [
  {
    id: 1,
    chip: 'M2',
    price: 'From $999',
    img: 'images/macbook-air-midnight-m3.webp',
    colors: [
      { label: 'Midnight', bg: '#2e3641', img: 'images/macbook-air-midnight-m3.webp' },
      { label: 'Space gray', bg: '#b2b5b8', img: 'images/macbook-air-spacegray-m2.webp' },
      { label: 'Silver', bg: '#e0e2e1', img: 'images/macbook-air-silver-m2.webp' },
    ],
    specs: ['8-Core CPU', '8-Core GPU', '16GB Unified Memory', '256GB SSD Storage'],
    icon: 'images/apple-m2-icon.webp',
  },
  {
    id: 2,
    chip: 'M3',
    price: 'From $1,299',
    img: 'images/macbook-air-spacegray-m3.webp',
    colors: [
      { label: 'Space gray', bg: '#7d7e80', img: 'images/macbook-air-spacegray-m3.webp' },
      { label: 'Midnight', bg: '#2e3641', img: 'images/macbook-air-midnight-m3.webp' },
      { label: 'Starlight', bg: '#f0e5d3', img: 'images/macbook-air-starlight-m3.webp' },
      { label: 'Gold', bg: '#f0e0d3', img: 'images/macbook-air-gold-m2.webp' },
    ],
    specs: ['8-Core CPU', '10-Core GPU', '24GB Unified Memory', '512GB SSD Storage'],
    icon: 'images/apple-m3-icon.webp',
  },
]

export const watchModels = [
  {
    imgs: ['images/watch10-side.webp', 'images/watch10.webp'],
    name: 'Apple Watch Series 10',
    price: 'From $399',
    description: ['45mm or 41mm case size', '50m water resistant', 'Swimproof'],
  },
  {
    imgs: ['images/watch-hermes-side.webp', 'images/watch-hermes.webp'],
    name: 'Apple Watch Hermes',
    price: 'From $1,149',
    description: ['44mm or 40mm case size', '50m water resistant', 'Swimproof'],
  },
  {
    imgs: ['images/watch-se-side.webp', 'images/watche-se.webp'],
    name: 'Apple Watch Se',
    price: 'From $249',
    description: ['44mm case size', '10m water resistant', 'Swimproof'],
  },
]

export const imacModels = [
  {
    label: 'Green',
    bg: '#10505b',
    images: {
      side: 'images/imac/green-side.webp',
      front: 'images/imac/green-front.webp',
      back: 'images/imac/green-back.webp',
    },
  },
  {
    label: 'Yellow',
    bg: '#d48207',
    images: {
      side: 'images/imac/yellow-side.webp',
      front: 'images/imac/yellow-front.webp',
      back: 'images/imac/yellow-back.webp',
    },
  },
  {
    label: 'Orange',
    bg: '#e36942',
    images: {
      side: 'images/imac/orange-side.webp',
      front: 'images/imac/orange-front.webp',
      back: 'images/imac/orange-back.webp',
    },
  },
  {
    label: 'Pink',
    bg: '#b72c31',
    images: {
      side: 'images/imac/pink-side.webp',
      front: 'images/imac/pink-front.webp',
      back: 'images/imac/pink-back.webp',
    },
  },
  {
    label: 'Purple',
    bg: '#353a71',
    images: {
      side: 'images/imac/purple-side.webp',
      front: 'images/imac/purple-front.webp',
      back: 'images/imac/purple-back.webp',
    },
  },
  {
    label: 'Silver',
    bg: '#c7c8ca',
    images: {
      side: 'images/imac/silver-side.webp',
      front: 'images/imac/silver-front.webp',
      back: 'images/imac/silver-back.webp',
    },
  },
]
