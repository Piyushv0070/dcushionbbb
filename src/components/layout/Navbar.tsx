import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, MessageCircle, Sparkles, ArrowRight, Home } from 'lucide-react';
import { CategoryType, Product } from '../../types';
import { PageKind } from '../../hooks/useAppNavigation';
import { WHATSAPP_PHONE_NUMBER, formatINR } from '../../utils/whatsapp';
import { matchesProductSearch } from '../../utils/search';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  currentPage: PageKind;
  activeCategory: CategoryType;
  onNavigateHome: () => void;
  onSelectCategory: (cat: CategoryType) => void;
  onNavigateCustomize: () => void;
  onNavigateReels: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (query: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  currentPage,
  activeCategory,
  onNavigateHome,
  onSelectCategory,
  onNavigateCustomize,
  onNavigateReels,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  products,
  onSelectProduct
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return products.filter((p) => matchesProductSearch(p, searchQuery));
  }, [products, searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmitSearch = () => {
    setIsSearchDropdownOpen(false);
    onSearchSubmit(searchQuery);
  };

  const categories: { label: string; value: CategoryType; icon: string }[] = [
    { label: 'All Creations', value: 'all', icon: '✨' },
    { label: 'Sofa Covers', value: 'sofa-cover', icon: '🛋️' },
    { label: 'Cushion Covers', value: 'cushion', icon: '🌸' },
    { label: 'Bedsheets', value: 'bedsheet', icon: '🛏️' },
    { label: 'Table Covers', value: 'table-cover', icon: '🍽️' },
    { label: 'Fridge Covers', value: 'fridge-cover', icon: '🧊' }
  ];

  const handleNavClick = (cat: CategoryType) => {
    setMobileMenuOpen(false);
    onSelectCategory(cat);
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs border-b border-artisan-sand/80 transition-all select-none">
      
      {/* Top Tier: Logo & Core Actions */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-2 sm:gap-4">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center md:hidden shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-xl text-artisan-navy hover:bg-artisan-sand/60 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-artisan-rani" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Brand Logo (Responsive sizing so it never overflows 320px screens) */}
          <div className="flex items-center shrink-0 min-w-0">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              className="text-left group flex items-center gap-2 sm:gap-3 shrink-0"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-artisan-rani via-artisan-pink to-artisan-mango flex items-center justify-center text-white shadow-md shadow-pink-200/50 group-hover:rotate-6 transition-transform shrink-0">
                <span className="text-base sm:text-xl">🧵</span>
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-1 whitespace-nowrap">
                  <span className="font-serif font-black text-base sm:text-xl md:text-2xl tracking-tight text-artisan-navy group-hover:text-artisan-rani transition-colors">
                    Embroide <span className="text-artisan-rani font-handwriting text-lg sm:text-2xl md:text-3xl font-bold">X</span> Cushion
                  </span>
                </div>
                <p className="hidden sm:flex text-[9px] sm:text-[10px] tracking-wider font-semibold uppercase text-artisan-terracotta items-center gap-1.5 whitespace-nowrap">
                  <span>Handcrafted Dopamine Decor</span>
                  <span className="inline-block w-1 h-1 rounded-full bg-artisan-mango"></span>
                  <span>Small Batches</span>
                </p>
              </div>
            </button>
          </div>

          {/* Right Action Icons: Search, WhatsApp Direct, Wishlist, Bag */}
          <div className="flex items-center space-x-1 sm:space-x-3 shrink-0 ml-auto">
            
            {/* Search Input (Inline expandable on sm+, toggle button on mobile) */}
            <div className="relative" ref={searchContainerRef}>
              {showSearchInput ? (
                <>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSubmitSearch();
                    }}
                    className="hidden sm:flex items-center bg-artisan-sand/60 rounded-full px-3 py-1.5 border border-artisan-mango/50 shadow-2xs"
                  >
                    <Search className="w-3.5 h-3.5 text-artisan-clay mr-2 shrink-0" />
                    <input
                      type="text"
                      placeholder="Search cushions, bedsheets, sofa..."
                      value={searchQuery}
                      onFocus={() => setIsSearchDropdownOpen(true)}
                      onChange={(e) => {
                        onSearchChange(e.target.value);
                        setIsSearchDropdownOpen(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setIsSearchDropdownOpen(false);
                          setShowSearchInput(false);
                        }
                      }}
                      autoFocus
                      className="bg-transparent text-xs text-artisan-navy focus:outline-none w-44 md:w-56 placeholder-artisan-clay/60"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setShowSearchInput(false);
                        setIsSearchDropdownOpen(false);
                        onSearchChange('');
                      }}
                      className="text-artisan-clay hover:text-artisan-navy text-xs ml-1"
                      aria-label="Close search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSearchInput(false);
                      setIsSearchDropdownOpen(false);
                    }}
                    className="sm:hidden p-2 rounded-full bg-artisan-sand/70 text-artisan-rani transition"
                    aria-label="Close search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowSearchInput(true);
                    setIsSearchDropdownOpen(true);
                  }}
                  className="p-2 sm:p-2.5 rounded-full hover:bg-artisan-sand/60 text-artisan-navy transition"
                  title="Search items"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}

              {/* Live Search Results Dropdown (Full width on mobile, anchored right on sm+) */}
              {showSearchInput && isSearchDropdownOpen && searchQuery.trim().length > 0 && (
                <div className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 top-[118px] sm:top-auto sm:mt-2 sm:w-96 bg-white rounded-2xl shadow-2xl border border-artisan-sand overflow-hidden z-50">
                  <div className="px-3.5 py-2 bg-artisan-cream border-b border-artisan-sand flex items-center justify-between text-[11px] font-bold text-artisan-navy">
                    <span>Matching Creations ({searchResults.length})</span>
                    {searchResults.length > 0 && (
                      <button
                        type="button"
                        onClick={handleSubmitSearch}
                        className="text-artisan-rani hover:underline flex items-center gap-1"
                      >
                        <span>View in shop</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {searchResults.length > 0 ? (
                    <div className="max-h-72 overflow-y-auto divide-y divide-artisan-sand/50">
                      {searchResults.slice(0, 6).map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct(prod);
                            setIsSearchDropdownOpen(false);
                          }}
                          className="w-full text-left p-2.5 hover:bg-artisan-cream/80 transition flex items-center gap-3"
                        >
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-11 h-11 rounded-xl object-cover shrink-0 border border-artisan-sand"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-serif font-bold text-artisan-navy truncate">
                              {prod.name}
                            </p>
                            <p className="text-[10px] text-artisan-terracotta truncate">
                              {prod.craftTechnique}
                            </p>
                          </div>
                          <span className="text-xs font-black text-artisan-rani shrink-0">
                            {formatINR(prod.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center space-y-2">
                      <p className="text-xs font-semibold text-slate-600">
                        No matches for "{searchQuery.trim()}"
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSearchDropdownOpen(false);
                          onNavigateCustomize();
                        }}
                        className="text-[11px] font-bold text-artisan-rani hover:underline"
                      >
                        🎨 Request a custom design in our Bespoke Studio →
                      </button>
                    </div>
                  )}
                </div>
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

      {/* Mobile Full-Width Expandable Search Bar Row */}
      {showSearchInput && (
        <div className="sm:hidden border-t border-artisan-sand/60 bg-artisan-cream px-3 py-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmitSearch();
            }}
            className="flex items-center bg-white rounded-full px-3 py-1.5 border border-artisan-mango/50 shadow-2xs"
          >
            <Search className="w-3.5 h-3.5 text-artisan-clay mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search cushions, bedsheets, sofa covers..."
              value={searchQuery}
              onFocus={() => setIsSearchDropdownOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setIsSearchDropdownOpen(true);
              }}
              autoFocus
              className="flex-1 bg-transparent text-xs text-artisan-navy focus:outline-none placeholder-artisan-clay/60"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-artisan-clay hover:text-artisan-navy text-xs ml-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>
        </div>
      )}

      {/* Bottom Tier: Page & Category Navigation Bar */}
      <div className="border-t border-artisan-sand/60 bg-[#FFFDF9]/95 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-start md:justify-center space-x-1.5 sm:space-x-2 py-2 overflow-x-auto scrollbar-none">
            <button
              onClick={onNavigateHome}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                currentPage === 'home'
                  ? 'bg-artisan-navy text-white shadow-2xs'
                  : 'text-artisan-navy hover:bg-artisan-sand/70 hover:text-artisan-rani'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            {categories.map((cat) => {
              const isCatActive = currentPage === 'shop' && activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => handleNavClick(cat.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    isCatActive
                      ? 'bg-artisan-rani text-white shadow-2xs'
                      : 'text-artisan-navy hover:bg-artisan-sand/70 hover:text-artisan-rani'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateCustomize();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 border ${
                currentPage === 'customize'
                  ? 'bg-artisan-mango text-artisan-navy border-artisan-mango shadow-2xs'
                  : 'bg-artisan-mango/20 text-amber-900 hover:bg-artisan-mango/35 border-artisan-mango/40'
              }`}
            >
              <span>🎨</span>
              <span>Customize</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateReels();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 border ${
                currentPage === 'reels'
                  ? 'bg-artisan-pink text-white border-artisan-pink shadow-2xs'
                  : 'bg-pink-50 text-artisan-rani hover:bg-pink-100 border-pink-200'
              }`}
            >
              <span>📸</span>
              <span>Insta Reels</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu if active */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-artisan-cream border-t border-artisan-sand px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateHome();
            }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between ${
              currentPage === 'home'
                ? 'bg-artisan-navy text-white'
                : 'text-artisan-navy hover:bg-artisan-sand'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Home className="w-3.5 h-3.5" />
              <span>Home Page</span>
            </span>
          </button>

          <p className="text-[10px] font-bold text-artisan-terracotta uppercase tracking-wider pt-1 mb-1">Explore Categories</p>
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleNavClick(cat.value)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between ${
                currentPage === 'shop' && activeCategory === cat.value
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

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateCustomize();
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between bg-artisan-mango/20 text-amber-900 border border-artisan-mango/40"
          >
            <span className="flex items-center gap-2.5">
              <span>🎨</span>
              <span>Customize Your Own Design</span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          </button>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateReels();
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between bg-pink-50 text-artisan-rani border border-pink-200"
          >
            <span className="flex items-center gap-2.5">
              <span>📸</span>
              <span>Instagram Reels Wall</span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-artisan-rani" />
          </button>

          <div className="pt-3 border-t border-artisan-sand/60">
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hello! I would like to place an order via WhatsApp.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-xl font-bold text-xs shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Direct WhatsApp Ordering (+91 9956394143)</span>
            </a>
          </div>
        </div>
      )}

    </header>
  );
};
