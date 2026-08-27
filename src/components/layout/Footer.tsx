'use client';

import Link from 'next/link';
import {
  Bike,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '@/data/site';

export function Footer() {
  return (
    <footer className="bg-dark-900 text-white mt-auto">
      {/* Newsletter Section */}
      <div className="border-b border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Ride More. Pay Less.
            </h3>
            <p className="text-dark-400 mb-6">
              Get <span className="text-accent-400 font-semibold">5% OFF</span> your first order when you join our newsletter.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: Integrate email marketing
                alert('Thanks for subscribing! Use code VITILAN5 at checkout.');
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-accent-500 text-white font-semibold rounded-lg hover:bg-accent-600 transition-colors whitespace-nowrap"
              >
                Get My Discount
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <Bike className="text-accent-500" size={28} />
              <span>VITILAN</span>
            </Link>
            <p className="text-dark-400 mb-6 max-w-sm leading-relaxed">
              Premium electric bikes built for everyday commuting, weekend adventures,
              and everything in between. Ride further. Ride freely.
            </p>
            <div className="flex items-center gap-3">
              {['Instagram', 'Facebook', 'YouTube', 'TikTok'].map((social) => (
                <a
                  key={social}
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-dark-400 hover:text-accent-400 transition-colors uppercase tracking-wide"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/shop" className="text-dark-400 hover:text-accent-400 transition-colors">
                  All E-Bikes
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Compare Models
                </Link>
              </li>
              <li>
                <Link href="/find-your-ebike" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Find Your E-Bike
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/faq" className="text-dark-400 hover:text-accent-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/legal/shipping" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-dark-400 hover:text-accent-400 transition-colors flex items-center gap-2"
                >
                  <Mail size={14} /> {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-white mb-4">About</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="text-dark-400 hover:text-accent-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-400 hover:text-accent-400 transition-colors flex items-center gap-2"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} VITILAN. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-dark-500">
              <Link href="/legal/privacy" className="hover:text-accent-400 transition-colors">
                Privacy
              </Link>
              <Link href="/legal/terms" className="hover:text-accent-400 transition-colors">
                Terms
              </Link>
              <Link href="/legal/shipping" className="hover:text-accent-400 transition-colors">
                Shipping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
