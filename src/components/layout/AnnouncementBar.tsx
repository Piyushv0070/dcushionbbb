import React from 'react';
import { Sparkles, HeartHandshake, Truck, Phone } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../../utils/whatsapp';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-artisan-rani via-artisan-pink to-artisan-mango text-white text-[11px] sm:text-xs font-semibold py-2 px-3 sm:px-4 border-b border-black/10 shadow-xs relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

        {/* Left Coupon Highlight (Responsive on narrow mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-200 fill-yellow-200 animate-pulse shrink-0" />
          <span className="tracking-wide sm:hidden">
            10% OFF: <span className="bg-white/25 px-1.5 py-0.5 rounded font-mono font-bold text-yellow-100">FIRST10</span>
          </span>
          <span className="tracking-wide hidden sm:inline">
            FESTIVE OFFER: Use code <span className="bg-white/25 px-1.5 py-0.5 rounded font-mono font-bold text-yellow-100 tracking-wider">FIRST10</span> for 10% OFF
          </span>
        </div>

        {/* Center Artisan & Shipping Highlights (Hidden on small screens, Single Line on desktop) */}
        <div className="hidden xl:flex items-center gap-5 text-white/95 whitespace-nowrap text-xs">
          <div className="flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5 text-pink-200" />
            <span>Handmade by 40+ rural women artisans</span>
          </div>
          <span className="text-white/40">•</span>
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-amber-200" />
            <span>FREE Express Shipping above ₹999</span>
          </div>
        </div>

        {/* Right WhatsApp Official Support (Compact on mobile, full on tablet+) */}
        <div className="flex items-center gap-2 whitespace-nowrap shrink-0 ml-auto xl:ml-0">
          <a
            href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hello Embroide X Cushion team! I have a question regarding custom orders.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-black/20 hover:bg-black/30 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold text-white transition-colors border border-white/20 shadow-2xs"
          >
            <Phone className="w-3 h-3 text-emerald-300 fill-emerald-300 shrink-0" />
            <span className="sm:hidden">+91 9956394143</span>
            <span className="hidden sm:inline">WhatsApp: +91 9956394143</span>
          </a>
        </div>

      </div>
    </div>
  );
};
