'use client';

import Link from 'next/link';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types/product';
import { useCartStore } from '@/store/cart-store';
import { useCompareStore } from '@/store/compare-store';
import { generateWhatsAppLink } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = '' }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { isCompared, toggleProduct, canAdd } = useCompareStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      productSlug: product.slug,
      name: product.name,
      price: product.price,
      color: product.colors[0]?.name || 'Default',
      image: product.images[0],
      quantity: 1,
    });
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleProduct(product.id);
  };

  const compared = isCompared(product.id);

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group block bg-white rounded-2xl overflow-hidden border border-dark-100 hover:border-dark-200 hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-dark-50 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((badge) => (
            <Badge key={badge} variant="accent" size="sm">
              {badge}
            </Badge>
          ))}
        </div>

        {/* Action buttons - show on hover */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleCompare}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              compared
                ? 'bg-accent-500 text-white'
                : 'bg-white text-dark-600 hover:bg-dark-50 shadow-md'
            }`}
            aria-label={compared ? 'Remove from compare' : 'Add to compare'}
            disabled={!compared && !canAdd()}
          >
            <Heart size={16} fill={compared ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Quick view bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white text-dark-900 text-sm font-semibold rounded-lg hover:bg-dark-50 transition-colors"
            >
              <ShoppingCart size={16} />
              Add to Cart
            </button>
            <a
              href={generateWhatsAppLink(undefined, product.name)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center w-10 h-10 bg-[#25D366] text-white rounded-lg hover:bg-[#128C7E] transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <Eye size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="font-bold text-lg text-dark-900 group-hover:text-accent-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-xs text-dark-500 uppercase tracking-wide">
              {product.category.replace('-', ' ')}
            </p>
          </div>
        </div>

        <p className="text-sm text-dark-500 line-clamp-2 mb-3 mt-2">
          {product.tagline}
        </p>

        {/* Specs summary */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
          <div className="flex items-center gap-1.5 text-dark-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
            {product.motor.split(' ').slice(0, 2).join(' ')}
          </div>
          <div className="flex items-center gap-1.5 text-dark-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
            {product.battery.split(' ').slice(0, 2).join(' ')}
          </div>
          <div className="flex items-center gap-1.5 text-dark-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
            Range: {product.range}
          </div>
          <div className="flex items-center gap-1.5 text-dark-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
            {product.tires.split(' ').slice(0, 2).join(' ')}
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-end justify-between pt-3 border-t border-dark-100">
          <div>
            {product.originalPrice && (
              <span className="text-sm text-dark-400 line-through block">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
            <span className="text-2xl font-bold text-accent-600">
              {formatPrice(product.price, product.currency)}
            </span>
          </div>
          <span className="text-sm font-semibold text-dark-400 group-hover:text-accent-600 transition-colors">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
