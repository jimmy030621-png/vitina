import Link from 'next/link';
import { Award, Heart, Lightbulb, Leaf } from 'lucide-react';
import { Button } from '@/components/shared/Button';

export function BrandStory() {
  const values = [
    { icon: Lightbulb, title: 'Innovation', desc: 'Cutting-edge e-bike technology' },
    { icon: Award, title: 'Quality', desc: 'Rigorously tested, built to last' },
    { icon: Heart, title: 'Customer First', desc: 'Support that truly cares' },
    { icon: Leaf, title: 'Sustainability', desc: 'Clean mobility for a greener future' },
  ];

  return (
    <section className="py-16 md:py-24 bg-dark-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-dark-200">
              <img
                src="/images/products/m5/main.jpg"
                alt="VITILAN electric bike on a mountain trail"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-white rounded-2xl shadow-xl p-5 md:p-6 max-w-xs border border-dark-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                  <span className="text-accent-600 font-bold text-lg">40+</span>
                </div>
                <div>
                  <p className="font-bold text-dark-900">Years of Heritage</p>
                  <p className="text-xs text-dark-500">Family bike repair legacy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="text-sm font-semibold text-accent-600 uppercase tracking-widest">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 mt-2 mb-6 leading-tight">
              Built by a Family.
              <br />
              <span className="text-accent-500">Driven by Cycling.</span>
            </h2>
            <p className="text-lg text-dark-600 mb-4 leading-relaxed">
              Founded in 2021 by Adam and his brother, VITILAN&apos;s success is rooted in
              the strong family bond that drives their professional journey.
            </p>
            <p className="text-dark-500 mb-8 leading-relaxed">
              When Adam&apos;s aging father could no longer manage the family-owned bike
              repair shop that had been in operation for 40 years, Adam made the bold
              decision to leave his previous job and uphold the family legacy. Today,
              VITILAN combines technology, a love for cycling, and the desire for
              healthy, fast, and convenient commuting solutions.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl border border-dark-100"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center">
                    <value.icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-dark-900 text-sm">{value.title}</p>
                    <p className="text-xs text-dark-500">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button href="/about" variant="primary" size="lg">
              Read Our Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
