'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show after a short delay
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-3 w-56 bg-white rounded-xl shadow-2xl border border-dark-100 p-4 animate-slide-up">
          <div className="flex items-start justify-between mb-2">
            <span className="font-semibold text-dark-900 text-sm">Chat with us!</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-dark-400 hover:text-dark-600"
              aria-label="Close tooltip"
            >
              <X size={14} />
            </button>
          </div>
          <p className="text-xs text-dark-500 mb-3">
            Have questions about our e-bikes? Chat with us on WhatsApp for quick answers.
          </p>
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center text-xs font-semibold text-[#25D366] hover:underline"
          >
            Start a conversation →
          </a>
          {/* Triangle */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-dark-100 transform rotate-45" />
        </div>
      )}

      {/* Button */}
      <button
        onClick={() => setShowTooltip(!showTooltip)}
        className="relative group"
        aria-label="WhatsApp"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 group-hover:opacity-40 transition-opacity" />

        {/* Main button */}
        <a
          href={generateWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
          onClick={(e) => {
            // If tooltip is showing, let the link work; otherwise toggle tooltip
            if (!showTooltip) {
              e.preventDefault();
              setShowTooltip(true);
            }
          }}
        >
          <MessageCircle size={28} strokeWidth={2} />
        </a>
      </button>
    </div>
  );
}
