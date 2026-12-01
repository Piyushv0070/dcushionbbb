import React from 'react';
import { MessageCircle, Heart, ShieldCheck, Truck, Send, Instagram } from 'lucide-react';
import { CategoryType } from '../../types';
import { WHATSAPP_PHONE_NUMBER } from '../../utils/whatsapp';
import { INSTAGRAM_PROFILE_URL, INSTAGRAM_HANDLE } from '../../data/instagramReels';

interface FooterProps {
  onSelectCategory: (cat: CategoryType) => void;
  onNavigateCustomize: () => void;
  onNavigateReels: () => void;
  onNavigateFaq: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigateCustomize,
  onNavigateReels,
  onNavigateFaq
}) => {
  const handleCategoryClick = (cat: CategoryType) => {
    onSelectCategory(cat);
  };

  return (
    <footer className="bg-[#231915] text-white pt-14 pb-12 border-t-4 border-dashed border-artisan-mango relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 3 Guarantees Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 border-b border-white/10 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-artisan-mango shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm">Free Express Shipping</h4>
              <p className="text-xs text-slate-400 mt-0.5">Across all India on orders above ₹999</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-artisan-pink shrink-0">
              <Heart className="w-5 h-5 fill-artisan-pink" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm">100% Women-Handmade</h4>
              <p className="text-xs text-slate-400 mt-0.5">Supporting 40+ rural artisan livelihoods</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm">Razorpay Secure 256-Bit</h4>
              <p className="text-xs text-slate-400 mt-0.5">Instant UPI, Cards & WhatsApp booking</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links & About */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-artisan-rani to-artisan-mango flex items-center justify-center text-white text-lg">
                🧵
              </div>
              <span className="font-serif font-black text-2xl tracking-tight">
                Embroide <span className="text-artisan-rani font-handwriting text-3xl font-bold">X</span> Cushion
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              At Embroide X Cushion, we celebrate soulful Indian craftsmanship — bringing handcrafted warmth, oversized wool pompoms, Bengal Kantha stitches, and Lucknowi chikankari directly from skilled rural craftswomen to your joyful home.
            </p>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hello! I would like to know more about Embroide X Cushion.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-xs font-bold transition shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp: +91 9956394143</span>
              </a>

              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:opacity-95 text-white px-4 py-2 rounded-full text-xs font-bold transition shadow-md"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram ({INSTAGRAM_HANDLE})</span>
              </a>
            </div>
          </div>

          {/* Quick Shop Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-artisan-mango">Collections</p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleCategoryClick('sofa-cover')} className="hover:text-artisan-pink transition">
                  Sofa Covers & Slipcovers
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('bedsheet')} className="hover:text-artisan-pink transition">
                  Handcrafted Bedsheets
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('cushion')} className="hover:text-artisan-pink transition">
                  Cushion Covers
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('table-cover')} className="hover:text-artisan-pink transition">
                  Dining Table Covers
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('fridge-cover')} className="hover:text-artisan-pink transition">
                  6-Pocket Fridge Covers
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('all')} className="hover:text-artisan-pink transition">
                  View All Pieces
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-artisan-mango">Customer Care</p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button type="button" onClick={onNavigateCustomize} className="hover:text-artisan-pink transition">
                  Custom Design Studio
                </button>
              </li>
              <li>
                <button type="button" onClick={onNavigateReels} className="hover:text-artisan-pink transition">
                  Instagram Video Wall
                </button>
              </li>
              <li>
                <button type="button" onClick={onNavigateFaq} className="hover:text-artisan-pink transition">
                  Washing, Fabric Care & FAQs
                </button>
              </li>
              <li>
                <a href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hi! I want to track my order dispatch.')}`} target="_blank" rel="noopener noreferrer" className="hover:text-artisan-pink transition">
                  Track Your Dispatch
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hi! I want to discuss bulk wedding trousseau gifts.')}`} target="_blank" rel="noopener noreferrer" className="hover:text-artisan-pink transition">
                  Wedding & Bulk Gifting
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Stay Connected */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-artisan-mango">Join the Artisan Circle</p>
            <p className="text-xs text-slate-300">
              Get secret festive discount coupons and preview small batch releases before anyone else.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 text-xs px-3 py-2 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-artisan-pink flex-1"
              />
              <button
                onClick={() => alert('Thank you for subscribing! Your 10% coupon code is FIRST10')}
                className="bg-artisan-rani hover:bg-rose-700 text-white px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400">Zero spam. Just warm handmade love.</p>
          </div>

        </div>

        {/* Bottom Bar: Payment Logos & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <p>© 2026 <strong>Embroide X Cushion</strong>. Handcrafted with pride in India.</p>
          </div>

          {/* Payment Badges */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 font-semibold mr-1">Secured by:</span>
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-blue-300">Razorpay</span>
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-emerald-300">UPI</span>
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-amber-300">Cards</span>
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-green-300">WhatsApp COD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
