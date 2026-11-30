import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, MessageCircle, Sparkles } from 'lucide-react';
import { CategoryType } from '../types';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  activeCategory,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const categories: { label: string; value: CategoryType; icon: string }[] = [
    { label: 'All Creations', value: 'all', icon: '✨' },
    { label: 'Sofa Covers', value: 'sofa-cover', icon: '🛋️' },
    { label: 'Cushion Covers', value: 'cushion', icon: '🌸' },
    { label: 'Handcrafted Bedsheets', value: 'bedsheet', icon: '🛏️' },
    { label: 'Table Covers & Runners', value: 'table-cover', icon: '🍽️' },
    { label: 'Fridge & Appliance Covers', value: 'fridge-cover', icon: '🧊' }
  ];

  const handleNavClick = (cat: CategoryType) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    // Smooth scroll to catalog section
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs border-b border-artisan-sand/80 transition-all select-none">
      
      {/* Top Tier: Logo & Core Actions (Height: 72px) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-artisan-navy hover:bg-artisan-sand/60 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-artisan-rani" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Brand Logo (Always single-line, shrink-0, crisp margins) */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => {
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group flex items-center gap-3 shrink-0"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-artisan-rani via-artisan-pink to-artisan-mango flex items-center justify-center text-white shadow-md shadow-pink-200/50 group-hover:rotate-6 transition-transform shrink-0">
                <span className="text-xl">🧵</span>
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="font-serif font-black text-xl sm:text-2xl tracking-tight text-artisan-navy group-hover:text-artisan-rani transition-colors">
                    Embroide <span className="text-artisan-rani font-handwriting text-2xl sm:text-3xl font-bold">X</span> Cushion
                  </span>
                </div>
                <p className="text-[9px] sm:text-[10px] tracking-wider font-semibold uppercase text-artisan-terracotta flex items-center gap-1.5 whitespace-nowrap">
                  <span>Handcrafted Dopamine Decor</span>
                  <span className="inline-block w-1 h-1 rounded-full bg-artisan-mango"></span>
                  <span>Small Batches</span>
                </p>
              </div>
            </button>
          </div>

          {/* Right Action Icons: Search, WhatsApp Direct, Wishlist, Bag */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0 ml-auto">
            
            {/* Search Input / Expandable Bar */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-artisan-sand/60 rounded-full px-3 py-1.5 border border-artisan-mango/50 shadow-2xs">
                  <Search className="w-3.5 h-3.5 text-artisan-clay mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search cushions, bedsheets, sofa covers..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    autoFocus
                    className="bg-transparent text-xs text-artisan-navy focus:outline-none w-32 sm:w-48 placeholder-artisan-clay/60"
                  />
                  <button
                    onClick={() => {
                      setShowSearchInput(false);
                      onSearchChange('');
                    }}
                    className="text-artisan-clay hover:text-artisan-navy text-xs ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearchInput(true)}
                  className="p-2.5 rounded-full hover:bg-artisan-sand/60 text-artisan-navy transition"
                  title="Search items"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Direct WhatsApp Order CTA (Single Line, Never Wraps) */}
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hello Embroide X Cushion! I want to explore your handcrafted collection.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 px-3.5 py-1.5 rounded-full text-xs font-bold transition shadow-2xs whitespace-nowrap shrink-0"
              title="Order directly on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600 shrink-0" />
              <span>WhatsApp Order</span>
            </a>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="p-2.5 rounded-full hover:bg-artisan-sand/60 text-artisan-navy transition relative shrink-0"
              title="Your Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'text-artisan-rani fill-artisan-rani' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-artisan-rani text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button (Crisp Badge & Pill) */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-artisan-rani hover:bg-rose-700 text-white px-3.5 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all transform active:scale-95 shrink-0 whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Bag</span>
              <span className="bg-white text-artisan-rani rounded-full w-5 h-5 flex items-center justify-center text-xs font-black shrink-0">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Tier: Category Navigation Bar (Never Wraps, Elegant Pill Spacing) */}
      <div className="border-t border-artisan-sand/60 bg-[#FFFDF9]/95 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-start md:justify-center space-x-1.5 sm:space-x-2 py-2 overflow-x-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleNavClick(cat.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeCategory === cat.value
                    ? 'bg-artisan-rani text-white shadow-2xs'
                    : 'text-artisan-navy hover:bg-artisan-sand/70 hover:text-artisan-rani'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu if active */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-artisan-cream border-t border-artisan-sand px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <p className="text-[10px] font-bold text-artisan-terracotta uppercase tracking-wider mb-2">Explore Categories</p>
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleNavClick(cat.value)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between ${
                activeCategory === cat.value
                  ? 'bg-artisan-rani text-white'
                  : 'text-artisan-navy hover:bg-artisan-sand'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </span>
              <Sparkles className="w-3.5 h-3.5 opacity-60" />
            </button>
          ))}

          <div className="pt-3 border-t border-artisan-sand/60">
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hello! I would like to place an order via WhatsApp.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-xl font-bold text-xs shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Direct WhatsApp Ordering (+91 98765 43210)</span>
            </a>
          </div>
        </div>
      )}

    </header>
  );
};
