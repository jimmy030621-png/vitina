export const siteConfig = {
  name: 'VITILAN',
  tagline: 'Premium Electric Bikes for Urban Freedom & Adventure',
  description:
    'VITILAN offers premium electric bikes built for everyday commuting, weekend adventures, and everything in between. Ride further. Ride freely.',
  url: 'https://eu.vitilanebike.com',
  email: 'support@vitilanebike.com',
  whatsapp: {
    number: '8613800138000', // Placeholder - replace with actual number
    defaultMessage: "Hi VITILAN! I'm interested in your e-bikes. Can you help me?",
  },
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
    tiktok: '#',
  },
  firstOrderDiscount: {
    enabled: true,
    code: 'VITILAN5',
    percent: 5,
    bannerText: 'Get 5% OFF Your First Order — Use Code: VITILAN5',
  },
  nav: [
    { label: 'Shop', href: '/shop' },
    { label: 'E-Bikes', href: '/shop' },
    { label: 'Compare', href: '/compare' },
    { label: 'Find Your E-Bike', href: '/find-your-ebike' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  // Categories for "Shop by Riding Style"
  categories: [
    {
      slug: 'urban-commuting',
      name: 'Urban & Commuting',
      description: 'Fast, practical and comfortable electric bikes for everyday mobility.',
      image: '/images/products/l5/main.jpg',
      filterCategory: 'city' as const,
    },
    {
      slug: 'fat-tire-adventure',
      name: 'Fat Tire Adventure',
      description: 'Stable and confident riding across city streets, trails and mixed terrain.',
      image: '/images/products/i7pro/main.jpg',
      filterCategory: 'fat-tire' as const,
    },
    {
      slug: 'long-range',
      name: 'Long Range',
      description: 'More battery capacity for longer rides and bigger adventures.',
      image: '/images/products/t7pro/main.jpg',
      filterCategory: 'high-performance' as const,
    },
    {
      slug: 'high-performance',
      name: 'High Performance',
      description: 'Powerful motors, upgraded suspension and premium components.',
      image: '/images/products/t7pro/main.jpg',
      filterCategory: 'high-performance' as const,
    },
    {
      slug: 'step-through',
      name: 'Step-Through / Comfort',
      description: 'Easy to mount, comfortable ride, perfect for casual city cruising.',
      image: '/images/products/l5/main.jpg',
      filterCategory: 'city' as const,
    },
  ],
};

export type SiteConfig = typeof siteConfig;
