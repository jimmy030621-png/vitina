import { Zap, Shield, Truck, Headphones } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { BrandStory } from '@/components/home/BrandStory';
import { LifestyleSection } from '@/components/home/LifestyleSection';
import { siteConfig } from '@/data/site';
import { ArrowRight, Bike } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* ========== HERO ========== */}
      <section className="relative bg-dark-900 text-white overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900/85 to-dark-800" />
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-right"
          style={{ backgroundImage: "url('/images/products/t7pro/main.jpg')" }}
        />
        {/* Decorative glow */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40 lg:py-52">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
              </span>
              <span className="text-sm font-medium text-dark-200">
                Premium Electric Bikes • Shipped in Europe
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
              Ride Further.
              <br />
              <span className="bg-gradient-to-r from-accent-400 via-accent-500 to-gold-400 bg-clip-text text-transparent">
                Ride Freely.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-dark-300 mb-10 max-w-xl leading-relaxed">
              Premium electric bikes built for everyday commuting, weekend adventures,
              and everything in between. Experience the freedom of riding without limits.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/shop" size="lg" variant="primary" rightIcon={<ArrowRight size={20} />}>
                Shop E-Bikes
              </Button>
              <Button
                href="/find-your-ebike"
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white border"
              >
                Find Your Perfect Ride
              </Button>
            </div>

            {/* Trust statement */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-dark-400">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Designed for Comfort
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Built for Adventure
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Made for Everyday Life
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-white/50" />
          </div>
        </div>
      </section>

      {/* ========== TRUST BADGES ========== */}
      <section className="bg-white border-b border-dark-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Zap, title: 'Powerful Motors', desc: '500W to 2000W Dual Motor' },
              { icon: Truck, title: 'Europe Shipping', desc: 'Fast & tracked delivery' },
              { icon: Shield, title: 'Quality Assured', desc: 'Rigorously tested bikes' },
              { icon: Headphones, title: 'Expert Support', desc: 'WhatsApp & email help' },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-accent-50 to-accent-100 text-accent-600 flex items-center justify-center">
                  <item.icon size={26} strokeWidth={2} />
                </div>
                <div>
                  <p className="font-bold text-dark-900">{item.title}</p>
                  <p className="text-sm text-dark-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CATEGORIES ========== */}
      <section className="py-16 md:py-24 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-accent-600 uppercase tracking-widest">
              Explore the Range
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 mt-2 mb-4">
              Shop by Riding Style
            </h2>
            <p className="text-dark-500 max-w-2xl mx-auto text-lg">
              From urban commuting to off-road adventures, find the perfect e-bike for your lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {siteConfig.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.filterCategory}`}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-dark-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="absolute inset-0 bg-dark-50">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-4 md:p-5 flex flex-col justify-end">
                  <h3 className="font-bold text-white text-base md:text-lg mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-white/70 text-xs line-clamp-2 mb-3">
                    {cat.description}
                  </p>
                  <span className="text-accent-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Shop now <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <FeaturedProducts />

      {/* ========== LIFESTYLE ========== */}
      <LifestyleSection />

      {/* ========== BRAND STORY ========== */}
      <BrandStory />

      {/* ========== BIG CTA ========== */}
      <section className="relative py-20 md:py-28 bg-dark-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 to-dark-800" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-500/20 text-accent-400 mb-6">
            <Bike size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to Start Riding?
          </h2>
          <p className="text-lg text-dark-300 mb-8 max-w-2xl mx-auto">
            Join thousands of riders who have transformed their commute and adventures
            with VITILAN electric bikes. Your next ride starts here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/shop" size="lg" variant="primary" rightIcon={<ArrowRight size={20} />}>
              Shop All E-Bikes
            </Button>
            <Button
              href="/contact"
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white border"
            >
              Talk to Us
            </Button>
          </div>
          <p className="mt-6 text-sm text-dark-500">
            Free shipping across Europe • WhatsApp support 7 days a week
          </p>
        </div>
      </section>
    </div>
  );
}
