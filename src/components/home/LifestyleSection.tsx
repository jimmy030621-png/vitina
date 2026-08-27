import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function LifestyleSection() {
  const sections = [
    {
      title: 'Ride the City',
      description: 'Navigate urban streets with ease and style',
      image: '/images/products/l5/main.jpg',
      category: 'city',
    },
    {
      title: 'Weekend Adventure',
      description: 'Explore trails beyond the pavement',
      image: '/images/products/t7pro/main.jpg',
      category: 'adventure',
    },
    {
      title: 'Go Further',
      description: 'Long range batteries for bigger journeys',
      image: '/images/products/i7pro/main.jpg',
      category: 'long-range',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-accent-600 uppercase tracking-widest">
            Life on Two Wheels
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 mt-2 mb-4">
            Ride Your Way
          </h2>
          <p className="text-dark-500 max-w-2xl mx-auto text-lg">
            Whether you&apos;re commuting to work, exploring coastal roads, or hitting
            mountain trails — there&apos;s a VITILAN e-bike made for your ride.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.title}
              href="/shop"
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden"
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${section.image})` }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{section.title}</h3>
                <p className="text-white/70 mb-4">{section.description}</p>
                <span className="inline-flex items-center gap-2 text-accent-400 font-semibold text-sm group-hover:gap-3 transition-all">
                  Explore <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
