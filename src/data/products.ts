import type { Product } from '@/types/product';

export const products: Product[] = [
  // ========== i7PRO 3.0 ==========
  {
    id: 'i7pro-3-0',
    slug: 'i7pro-3-0',
    name: 'i7PRO 3.0',
    price: 1399,
    currency: 'EUR',
    category: 'folding',
    tagline: 'Premium Folding Fat Tire E-Bike with Smart Features',
    shortDescription:
      'A compact folding fat tire e-bike with Samsung battery, APP connectivity, and AirTag positioning — perfect for urban riders who want it all.',
    description:
      'The i7PRO 3.0 is our flagship folding fat tire electric bike. Built with a premium Samsung 48V 20AH battery and a powerful 750W brushless motor (1200W peak), it delivers impressive range and performance in a compact, foldable package. Equipped with smart features like APP connectivity, AirTag positioning, and a USB charging port, this bike is designed for the modern urban rider who values both convenience and performance.',
    featured: true,
    badges: ['Best Seller', 'Smart Features'],
    images: [
      '/images/products/i7pro/main.jpg',
      '/images/products/i7pro/specs.jpg',
    ],
    colors: [
      { name: 'White', value: '#FFFFFF', imageIndex: 0 },
      { name: 'Green', value: '#2D6A4F', imageIndex: 0 },
      { name: 'Black', value: '#000000', imageIndex: 0 },
    ],
    battery: '48V / 20AH Samsung Lithium Battery',
    motor: '48V 750W Brushless Motor',
    peakPower: '1200W',
    range: '80-100 km',
    rangeMinKm: 80,
    rangeMaxKm: 100,
    brakes: '180mm Logan Hydraulic Disc Brake',
    suspension: 'Pneumatic Front Fork + Hydraulic Shock Absorber',
    gears: 'Shimano 8 Speed',
    tires: '20" x 4" CST Puncture-proof Fat Tires',
    tireSize: '20 x 4',
    display: '48V Color Display with APP, AirTag positioning, USB charging port',
    payload: '330 lbs / 150 kg',
    motorPowerW: 750,
    batteryVoltage: 48,
    batteryCapacityAh: 20,
    highlights: [
      'Samsung 48V 20AH battery for long range',
      '750W brushless motor (1200W peak)',
      'Smart APP connectivity',
      'AirTag positioning search function',
      'USB charging port on display',
      'Compact folding design for easy storage',
      'Shimano 8-speed gearing',
      'CST puncture-proof fat tires',
    ],
    bestFor: ['commuting', 'urban', 'folding-portability', 'weekend-adventure'],
    faq: [
      {
        question: 'How far can the i7PRO 3.0 go on a single charge?',
        answer: 'The i7PRO 3.0 has a range of 80-100 km on a single charge, depending on riding conditions, rider weight, and pedal assist level.',
      },
      {
        question: 'How long does it take to fold?',
        answer: 'The i7PRO 3.0 can be folded in approximately 30 seconds, making it easy to store in small spaces or transport in a car trunk.',
      },
      {
        question: 'Does it come with a warranty?',
        answer: 'Please refer to our warranty section or contact us directly for the most up-to-date warranty information.',
      },
    ],
  },

  // ========== L5 ==========
  {
    id: 'l5',
    slug: 'l5',
    name: 'L5',
    price: 1299,
    currency: 'EUR',
    category: 'city',
    tagline: 'Elegant Step-Through City E-Bike with Mid-Drive Motor',
    shortDescription:
      'A stylish step-through city e-bike featuring a mid-drive motor with torque sensor for a natural, smooth riding experience.',
    description:
      'The L5 is our premium city commuter e-bike with an elegant step-through frame design. Featuring a mid-drive motor with torque sensor technology, it delivers a natural and intuitive riding feel that makes every commute a pleasure. The Samsung battery and comfortable geometry make it perfect for daily urban riding.',
    featured: true,
    badges: ['City Commuter', 'Step-Through'],
    images: [
      '/images/products/l5/main.jpg',
      '/images/products/l5/specs.jpg',
    ],
    colors: [
      { name: 'Yellow', value: '#EAB308', imageIndex: 0 },
      { name: 'Blue', value: '#1E40AF', imageIndex: 0 },
      { name: 'Black', value: '#000000', imageIndex: 0 },
      { name: 'Green', value: '#86EFAC', imageIndex: 0 },
    ],
    battery: '48V / 15AH Samsung Lithium Battery',
    motor: '48V 500W Mid-Drive Brushless Motor',
    peakPower: '960W',
    range: '60-90 km',
    rangeMinKm: 60,
    rangeMaxKm: 90,
    brakes: '180mm Logan Hydraulic Disc Brake',
    suspension: 'Front Suspension Fork',
    gears: 'Shimano 7 Speed',
    tires: '26" x 2.4" Kenda Tires',
    tireSize: '26 x 2.4',
    display: '48V Color Display with APP, AirTag positioning, USB charging port',
    payload: '330 lbs / 150 kg',
    motorPowerW: 500,
    batteryVoltage: 48,
    batteryCapacityAh: 15,
    highlights: [
      'Step-through frame for easy mounting',
      'Mid-drive motor with torque sensor',
      'Samsung 48V 15AH battery',
      'Smart APP connectivity',
      'Rear rack included for cargo',
      'Comfortable upright riding position',
      '26" wheels for smooth city riding',
    ],
    bestFor: ['commuting', 'urban', 'city-cruising', 'step-through'],
    faq: [
      {
        question: 'Is the L5 suitable for taller riders?',
        answer: 'The L5 features a step-through design with a 26" wheel size, making it suitable for a wide range of rider heights. The adjustable seat post allows for further customization.',
      },
      {
        question: 'What is a torque sensor?',
        answer: 'A torque sensor measures how hard you are pedaling and provides proportional motor assistance, resulting in a very natural and smooth riding feel compared to cadence sensors.',
      },
    ],
  },

  // ========== U3 ==========
  {
    id: 'u3',
    slug: 'u3',
    name: 'U3',
    price: 899,
    currency: 'EUR',
    category: 'fat-tire',
    tagline: 'Affordable Folding Fat Tire E-Bike',
    shortDescription:
      'An entry-level folding fat tire e-bike that delivers great value without compromising on the essentials.',
    description:
      'The U3 is our most affordable folding fat tire electric bike, perfect for riders who want to experience the joy of e-biking without breaking the bank. Featuring a 750W motor and puncture-resistant tires, it offers reliable performance for daily commuting and weekend rides.',
    featured: false,
    badges: ['Best Value', 'Entry Level'],
    images: [
      '/images/products/u3/main.jpg',
      '/images/products/u3/specs.jpg',
    ],
    colors: [
      { name: 'Green', value: '#16A34A', imageIndex: 0 },
      { name: 'Black', value: '#000000', imageIndex: 0 },
      { name: 'White', value: '#FFFFFF', imageIndex: 0 },
    ],
    battery: '48V 13AH Battery',
    motor: '750W Brushless Hub Motor',
    peakPower: '1056W',
    range: '60 km',
    rangeMinKm: 45,
    rangeMaxKm: 60,
    brakes: '160mm Mechanical Disc Brake',
    suspension: 'Spring Suspension Fork',
    gears: 'Shimano 7 Speed',
    tires: '20" x 3" CHAOYANG Puncture-resistant Fat Tires',
    tireSize: '20 x 3',
    display: '48V LCD Color Display',
    payload: '330 lbs / 150 kg',
    motorPowerW: 750,
    batteryVoltage: 48,
    batteryCapacityAh: 13,
    highlights: [
      'Affordable entry-level price',
      '750W powerful motor (1056W peak)',
      'Foldable design for easy storage',
      'Puncture-resistant fat tires',
      'Rear rack included',
      'Shimano 7-speed gearing',
    ],
    bestFor: ['commuting', 'budget', 'folding-portability', 'urban'],
    faq: [
      {
        question: 'What is the range of the U3?',
        answer: 'The U3 has a range of up to 60 km on a single charge, depending on riding conditions and pedal assist level.',
      },
      {
        question: 'Is the U3 good for beginners?',
        answer: 'Absolutely! The U3 is a great choice for first-time e-bike riders. It is easy to operate, stable, and offers a comfortable riding experience.',
      },
    ],
  },

  // ========== U7 ==========
  {
    id: 'u7',
    slug: 'u7',
    name: 'U7',
    price: 1249,
    currency: 'EUR',
    category: 'folding',
    tagline: 'Step-Through Folding Fat Tire E-Bike',
    shortDescription:
      'A comfortable step-through folding fat tire e-bike with Samsung battery and hydraulic disc brakes.',
    description:
      'The U7 combines the convenience of a folding design with the accessibility of a step-through frame. Featuring a Samsung 48V 20AH battery, 750W motor, and Logan hydraulic disc brakes, it offers premium features in a practical package. Perfect for riders who want easy mounting and compact storage.',
    featured: true,
    badges: ['Step-Through', 'Long Range'],
    images: [
      '/images/products/u7/main.jpg',
      '/images/products/u7/specs.jpg',
    ],
    colors: [
      { name: 'White', value: '#FFFFFF', imageIndex: 0 },
      { name: 'Black', value: '#000000', imageIndex: 0 },
      { name: 'Red', value: '#DC2626', imageIndex: 0 },
    ],
    battery: '48V 20AH Samsung Lithium Battery',
    motor: '750W Brushless Hub Motor',
    peakPower: '1200W',
    range: '80 km',
    rangeMinKm: 65,
    rangeMaxKm: 80,
    brakes: 'Logan Hydraulic Disc Brake 180mm',
    suspension: 'Spring Suspension Fork + Seat Shock',
    gears: 'Shimano 7 Speed',
    tires: '20" x 4" CST Puncture-proof Fat Tires',
    tireSize: '20 x 4',
    display: '48V LCD Color Display with USB charging port',
    payload: '330 lbs / 150 kg',
    motorPowerW: 750,
    batteryVoltage: 48,
    batteryCapacityAh: 20,
    highlights: [
      'Step-through frame for easy access',
      'Samsung 48V 20AH battery',
      '750W motor (1200W peak)',
      'Foldable and portable',
      'Hydraulic disc brakes',
      'Rear rack and fenders included',
      'CST puncture-proof fat tires',
    ],
    bestFor: ['commuting', 'step-through', 'folding-portability', 'urban'],
    faq: [
      {
        question: 'How much does the U7 weigh?',
        answer: 'The U7 weighs approximately 34 kg. While it is foldable, we recommend considering the weight if you plan to carry it frequently.',
      },
      {
        question: 'Can I ride the U7 in the rain?',
        answer: 'The U3 features an IPX5 water-resistant rating, meaning it can handle light rain and wet conditions. However, we do not recommend riding in heavy downpours or submerging the bike.',
      },
    ],
  },

  // ========== T7PRO ==========
  {
    id: 't7pro',
    slug: 't7pro',
    name: 'T7PRO',
    price: 1899,
    originalPrice: 1999,
    currency: 'EUR',
    category: 'high-performance',
    tagline: 'Flagship Off-Road E-Bike with Bafang Motor',
    shortDescription:
      'Our top-of-the-line off-road electric bike featuring a Bafang 1000W motor, full suspension, and a massive Samsung battery for extreme adventures.',
    description:
      'The T7PRO is our flagship high-performance electric bike built for serious off-road adventures. Powered by a Bafang 1000W mid-drive motor (1600W peak, 90Nm torque) and paired with a 52V 20Ah Samsung battery, it delivers incredible power and range. The full suspension system with DNM rear shock and pneumatic double crown fork handles the toughest trails with ease.',
    featured: true,
    badges: ['Flagship', 'Off-Road', 'Full Suspension'],
    images: [
      '/images/products/t7pro/main.jpg',
      '/images/products/t7pro/specs.jpg',
    ],
    colors: [
      { name: 'Yellow', value: '#EAB308', imageIndex: 0 },
      { name: 'Black', value: '#000000', imageIndex: 0 },
      { name: 'Chameleon', value: '#7C3AED', imageIndex: 0 },
    ],
    battery: '52V, 20Ah, 1040Wh Samsung Li-ion Battery',
    motor: '1000W Bafang Motor, 90Nm Torque',
    peakPower: '1600W',
    range: '96-128 km',
    rangeMinKm: 96,
    rangeMaxKm: 128,
    brakes: 'TEKTRO 180mm Front & Rear Hydraulic Disc Brakes',
    suspension:
      'Full Suspension — DNM AO-8RC Rear Shock (3-step lockout, air adjustable) + Pneumatic Double Crown Fork',
    gears: 'SHIMANO 8-Speed, 1-8 Levels Thumb Shifter',
    tires: 'CST 26" x 4.0" Fat Tires, Puncture-resistant',
    tireSize: '26 x 4',
    display: 'TFT Color Screen with USB charging port',
    payload: '330 lbs / 150 kg',
    motorPowerW: 1000,
    batteryVoltage: 52,
    batteryCapacityAh: 20,
    highlights: [
      'Bafang 1000W motor (1600W peak, 90Nm)',
      'Samsung 52V 20Ah battery (1040Wh)',
      'Full suspension system',
      'DNM AO-8RC rear shock',
      'Pneumatic double crown fork',
      'TEKTRO hydraulic disc brakes',
      'CST 26x4.0" puncture-resistant tires',
      'Up to 128km range',
    ],
    bestFor: ['off-road', 'adventure', 'performance', 'long-distance'],
    faq: [
      {
        question: 'Is the T7PRO suitable for mountain biking?',
        answer: 'Absolutely! The T7PRO is specifically designed for off-road and mountain trail riding with its full suspension system, high torque Bafang motor, and fat tires for traction.',
      },
      {
        question: 'What makes the Bafang motor special?',
        answer: 'Bafang is one of the most respected e-bike motor manufacturers. The 1000W motor with 90Nm of torque provides powerful and smooth assistance, especially on steep climbs and technical terrain.',
      },
    ],
  },

  // ========== V3 ==========
  {
    id: 'v3',
    slug: 'v3',
    name: 'V3',
    price: 999,
    currency: 'EUR',
    category: 'folding',
    tagline: 'Compact Folding Fat Tire E-Bike',
    shortDescription:
      'A compact and affordable folding fat tire e-bike with 750W power and hydraulic brakes.',
    description:
      'The V3 is a compact folding fat tire electric bike that offers a perfect balance of price, power, and portability. With a 750W motor (1200W peak), hydraulic disc brakes, and a 48V 13AH battery, it delivers reliable performance for urban commuting and recreational riding.',
    featured: false,
    badges: ['Value Pick'],
    images: [
      '/images/products/v3/main.jpg',
      '/images/products/v3/specs.jpg',
    ],
    colors: [{ name: 'Black', value: '#000000', imageIndex: 0 }],
    battery: '48V / 13AH Lithium Battery',
    motor: '48V 750W Motor',
    peakPower: '1200W',
    range: '50-70 km',
    rangeMinKm: 50,
    rangeMaxKm: 70,
    brakes: 'LOGAN Hydraulic Disc Brakes',
    suspension: 'Front Suspension Fork',
    gears: 'Shimano 7 Speed',
    tires: '20" x 4.0" CHAOYANG Puncture-proof Tires',
    tireSize: '20 x 4',
    display: '48V 81F LCD Color Display with USB charging port',
    payload: '330 lbs / 150 kg',
    motorPowerW: 750,
    batteryVoltage: 48,
    batteryCapacityAh: 13,
    highlights: [
      '750W powerful motor (1200W peak)',
      'Hydraulic disc brakes',
      'Foldable and compact',
      '20x4.0" fat tires for stability',
      'USB charging port',
      'Rear rack included',
    ],
    bestFor: ['commuting', 'budget', 'folding-portability', 'urban'],
    faq: [
      {
        question: 'How fast can the V3 go?',
        answer: 'The V3 has a top assisted speed of approximately 25 km/h (compliant with EU regulations). Actual speed may vary based on local regulations and settings.',
      },
    ],
  },

  // ========== H5 ==========
  {
    id: 'h5',
    slug: 'h5',
    name: 'H5',
    price: 1499,
    currency: 'EUR',
    category: 'dual-motor',
    tagline: 'Dual Motor All-Terrain Fat Tire E-Bike',
    shortDescription:
      'A powerful dual-motor fat tire e-bike with 3000W peak power for extreme off-road and all-terrain adventures.',
    description:
      'The H5 is our dual-motor all-terrain electric bike, featuring two 1000W brushless hub motors delivering a staggering 3000W of peak power. Combined with a high-capacity 52V 25Ah battery and 24" x 4.0" fat tires, this bike can conquer any terrain with confidence. Perfect for riders who demand maximum power and traction.',
    featured: true,
    badges: ['Dual Motor', 'All-Terrain', 'Most Powerful'],
    images: [
      '/images/products/h5/main.jpg',
      '/images/products/h5/specs.jpg',
    ],
    colors: [{ name: 'Black+Blue', value: '#1E40AF', imageIndex: 0 }],
    battery: '52V 25Ah High-capacity Removable Battery',
    motor: '1000W x 2 Brushless Rear Hub Motor',
    peakPower: '3000W',
    range: '80-105 km',
    rangeMinKm: 80,
    rangeMaxKm: 105,
    brakes: 'LOGAN Front and Rear Hydraulic Brakes',
    suspension: 'Front Suspension Fork',
    gears: 'Shimano 7 Speed',
    tires: 'CHAOYANG 24" x 4.0" Fat Tires',
    tireSize: '24 x 4',
    display: '52V LCD Display',
    payload: '330 lbs / 150 kg',
    motorPowerW: 2000, // dual 1000W = 2000W nominal
    batteryVoltage: 52,
    batteryCapacityAh: 25,
    highlights: [
      'Dual 1000W motors (3000W peak)',
      '52V 25Ah high-capacity battery',
      'All-wheel drive traction',
      '24x4.0" fat tires',
      'LOGAN hydraulic brakes',
      'Removable battery',
      'Rear rack included',
    ],
    bestFor: ['off-road', 'adventure', 'performance', 'all-terrain'],
    faq: [
      {
        question: 'How does dual motor work?',
        answer: 'The H5 features two motors — one in the front wheel and one in the rear wheel — providing all-wheel drive. This gives you incredible traction on slippery or uneven surfaces, and extra power for steep climbs.',
      },
      {
        question: 'Can I use just one motor to save battery?',
        answer: 'Yes, the H5 typically allows you to switch between front-only, rear-only, or dual-motor mode, depending on your needs for power or range.',
      },
    ],
  },

  // ========== V7 ==========
  {
    id: 'v7',
    slug: 'v7',
    name: 'V7',
    price: 1199,
    currency: 'EUR',
    category: 'folding',
    tagline: 'Folding Fat Tire E-Bike with Hydraulic Fork',
    shortDescription:
      'A versatile folding fat tire e-bike with hydraulic front fork, long-range battery, and integrated wheel motor.',
    description:
      'The V7 is a versatile folding fat tire electric bike featuring a hydraulic front fork for a smoother ride and a 48V 20Ah battery for extended range. The 750W integrated wheel motor delivers clean power with 1200W peak output. With its color screen display and USB interface, it combines practicality with modern features.',
    featured: false,
    badges: ['Long Range'],
    images: ['/images/products/v7/main.jpg'],
    colors: [{ name: 'Black', value: '#000000', imageIndex: 0 }],
    battery: '48V 20Ah Battery',
    motor: '750W Integrated Wheel Motor',
    peakPower: '1200W',
    range: '65-104 km',
    rangeMinKm: 65,
    rangeMaxKm: 104,
    brakes: '180mm Logan Hydraulic Disc Brake',
    suspension: 'Hydraulic Front Fork',
    gears: 'Shimano 7 Speed',
    tires: '20" x 4.0" CHAOYANG Puncture-proof Tires',
    tireSize: '20 x 4',
    display: '48V Color Screen Instrument with USB interface, Mileage Display',
    payload: '330 lbs / 150 kg',
    motorPowerW: 750,
    batteryVoltage: 48,
    batteryCapacityAh: 20,
    highlights: [
      'Hydraulic front fork for comfort',
      '48V 20Ah battery (up to 104km range)',
      '750W integrated wheel motor (1200W peak)',
      'Foldable design',
      'Color screen display',
      'USB charging interface',
      'Logan hydraulic disc brakes',
    ],
    bestFor: ['commuting', 'long-distance', 'folding-portability', 'urban'],
    faq: [
      {
        question: 'What is the maximum range of the V7?',
        answer: 'The V7 can travel up to 104 km on a single charge under optimal conditions (lowest pedal assist level, flat terrain, light rider). Real-world range is typically 65-104 km depending on conditions.',
      },
    ],
  },

  // ========== M5 ==========
  {
    id: 'm5',
    slug: 'm5',
    name: 'M5',
    price: 1499,
    originalPrice: 1599,
    currency: 'EUR',
    category: 'mountain',
    tagline: 'Full Suspension Mountain E-Bike',
    shortDescription:
      'A full suspension mountain e-bike with LG battery, 9-speed gearing, and premium CST tires for trail riding.',
    description:
      'The M5 is our full suspension mountain electric bike, designed for riders who want to tackle challenging trails with confidence. Featuring an EXSHO air suspension front fork and DNM air suspension rear shock, it absorbs bumps and provides excellent traction. The 48V 15Ah LG battery and 500W motor (960W peak) deliver reliable power on climbs.',
    featured: true,
    badges: ['Mountain', 'Full Suspension'],
    images: ['/images/products/m5/main.jpg'],
    colors: [{ name: 'Green Chameleon', value: '#166534', imageIndex: 0 }],
    battery: '48V 15Ah LG Lithium-ion Battery',
    motor: '500W Brushless Gear Hub Motor',
    peakPower: '960W',
    range: '50-80 km',
    rangeMinKm: 50,
    rangeMaxKm: 80,
    brakes: 'TEKTRO 180mm Front & Rear Hydraulic Disc Brakes',
    suspension:
      'EXSHO Air Suspension Front Fork + DNM Air Suspension Shock Absorber',
    gears: 'Shimano 9 Speed',
    tires: '27.5" x 2.8" CST Puncture-proof Tires',
    tireSize: '27.5 x 2.8',
    display: 'LCD Color Display with USB charging port',
    payload: '330 lbs / 150 kg',
    motorPowerW: 500,
    batteryVoltage: 48,
    batteryCapacityAh: 15,
    highlights: [
      'Full air suspension (front + rear)',
      'LG 48V 15Ah battery',
      'Shimano 9-speed gearing',
      'TEKTRO hydraulic disc brakes',
      '27.5" CST puncture-proof tires',
      'Designed for mountain trails',
      'USB charging port',
    ],
    bestFor: ['off-road', 'mountain', 'adventure', 'performance'],
    faq: [
      {
        question: 'Is the M5 a true mountain e-bike?',
        answer: 'Yes, the M5 features full air suspension with both front fork and rear shock, 9-speed Shimano gearing, and 27.5" tires designed specifically for mountain trail riding.',
      },
      {
        question: 'What is the advantage of air suspension?',
        answer: 'Air suspension is lighter and more adjustable than coil suspension. You can tune the air pressure to match your weight and riding style for optimal performance and comfort.',
      },
    ],
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(currentSlug: string, limit: number = 3): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return products.slice(0, limit);

  return products
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
