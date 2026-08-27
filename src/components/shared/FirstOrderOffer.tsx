'use client';

import { useState, useEffect } from 'react';
import { X, Gift } from 'lucide-react';
import { siteConfig } from '@/data/site';

const STORAGE_KEY = 'vitilan-offer-dismissed';

export function FirstOrderOffer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      // Show after a short delay
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem(STORAGE_KEY, 'true');
  };

  if (!siteConfig.firstOrderDiscount.enabled || !isVisible) return null;

  return (
    <div className="fixed bottom-24 right-6 z-40 max-w-xs animate-slide-up">
      <div className="bg-white rounded-2xl shadow-2xl border border-dark-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift size={18} />
            <span className="font-bold text-sm">Special Offer</span>
          </div>
          <button
            onClick={handleDismiss}
            className="text-white/70 hover:text-white transition-colors"
            aria-label="Dismiss offer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <h4 className="font-bold text-dark-900 text-lg mb-1">
            Ride More. Pay Less.
          </h4>
          <p className="text-dark-500 text-sm mb-4">
            Get <span className="font-bold text-accent-600">{siteConfig.firstOrderDiscount.percent}% OFF</span> your first order.
          </p>

          <div className="bg-dark-50 rounded-lg px-4 py-3 mb-4 border border-dashed border-dark-200 text-center">
            <p className="text-xs text-dark-500 uppercase tracking-wide mb-1">
              Use code
            </p>
            <p className="font-mono font-bold text-dark-900 text-xl tracking-widest">
              {siteConfig.firstOrderDiscount.code}
            </p>
          </div>

          <a
            href="/shop"
            className="block w-full text-center py-2.5 bg-dark-900 text-white text-sm font-semibold rounded-lg hover:bg-dark-800 transition-colors"
          >
            Shop E-Bikes Now
          </a>
        </div>
      </div>
    </div>
  );
}
