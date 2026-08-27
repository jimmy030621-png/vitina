import { ProductCard } from '@/components/product/ProductCard';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Button } from '@/components/shared/Button';
import { getFeaturedProducts } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Our Top Picks"
            title="Featured E-Bikes"
            description="Handpicked selection of our most popular electric bikes, built for every kind of rider and adventure."
          />
          <Button href="/shop" variant="outline" size="md" rightIcon={<ArrowRight size={18} />}>
            View All Bikes
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
