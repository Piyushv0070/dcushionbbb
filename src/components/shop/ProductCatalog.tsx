import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, RotateCcw, Sparkles, Search, X } from 'lucide-react';
import { CategoryType, Product } from '../../types';
import { ProductCard } from './ProductCard';
import { matchesProductSearch } from '../../utils/search';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (
    product: Product,
    size: string,
    config?: {
      style?: string;
      handrest?: string;
      pillowOption?: string;
      customNote?: string;
      unitPrice: number;
      quantity: number;
    }
  ) => void;
  searchQuery: string;
  onClearSearch?: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  searchQuery,
  onClearSearch
}) => {
  const [selectedCraft, setSelectedCraft] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(5000);

  const craftFilters = [
    { label: 'All Crafts', value: 'all' },
    { label: 'Ruffle Sofa Covers 🛋️', value: 'Ruffle' },
    { label: 'Kantha Stitch 🪡', value: 'Kantha' },
    { label: 'Pompoms & Tassels 🧶', value: 'Pompom' },
    { label: 'Lucknowi Chikankari 🌸', value: 'Chikankari' },
    { label: 'Kutch Mirror-Work ✨', value: 'Mirror' },
    { label: 'Quilted Appliances 🧊', value: 'Quilted' }
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Search query
      if (!matchesProductSearch(item, searchQuery)) {
        return false;
      }
      // Craft style
      if (selectedCraft !== 'all') {
        if (selectedCraft === 'Pompom' && !item.pompomDetails && !item.craftTechnique.includes('Pompom')) {
          return false;
        }
        if (selectedCraft !== 'Pompom' && !item.craftTechnique.toLowerCase().includes(selectedCraft.toLowerCase())) {
          return false;
        }
      }
      // Price filter
      if (item.price > maxPrice) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: featured (bestseller first)
      if (a.isBestseller && !b.isBestseller) return -1;
      if (!a.isBestseller && b.isBestseller) return 1;
      return 0;
    });
  }, [products, activeCategory, searchQuery, selectedCraft, maxPrice, sortBy]);

  const categories = [
    { label: 'All Pieces', value: 'all' as CategoryType },
    { label: 'Sofa Covers', value: 'sofa-cover' as CategoryType },
    { label: 'Cushion Covers', value: 'cushion' as CategoryType },
    { label: 'Handcrafted Bedsheets', value: 'bedsheet' as CategoryType },
    { label: 'Table Covers', value: 'table-cover' as CategoryType },
    { label: 'Fridge Covers', value: 'fridge-cover' as CategoryType }
  ];

  const handleResetFilters = () => {
    onSelectCategory('all');
    setSelectedCraft('all');
    setMaxPrice(5000);
    setSortBy('featured');
    if (onClearSearch) onClearSearch();
  };

  return (
    <section id="catalog-section" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold text-artisan-terracotta uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-artisan-mango" />
            <span>The Handcrafted Boutique</span>
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-artisan-navy mt-1">
            Pure Cotton Artisan Soft Furnishings
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Displaying {filteredProducts.length} authentic pieces with exact seater, sheet & cushion custom options
          </p>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-slate-600">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="bg-white border border-artisan-sand text-xs font-semibold text-artisan-navy rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-artisan-rani shadow-xs"
          >
            <option value="featured">Featured / Bestselling</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Customer Rating</option>
          </select>
        </div>
      </div>

      {/* Main Filter Bar */}
      <div className="space-y-4 mb-8 bg-white/70 p-4 rounded-2xl border border-artisan-sand shadow-xs">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onSelectCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition whitespace-nowrap ${
                activeCategory === cat.value
                  ? 'bg-artisan-rani text-white shadow-sm'
                  : 'bg-artisan-sand/60 text-artisan-navy hover:bg-artisan-sand'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Craft Technique Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-artisan-sand/60">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-1 flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3 text-artisan-clay" />
            <span>Craft:</span>
          </span>
          {craftFilters.map((craft) => (
            <button
              key={craft.value}
              onClick={() => setSelectedCraft(craft.value)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                selectedCraft === craft.value
                  ? 'bg-artisan-navy text-white'
                  : 'bg-white border border-artisan-sand text-artisan-navy hover:bg-artisan-sand/50'
              }`}
            >
              {craft.label}
            </button>
          ))}

          {/* Reset Button if filtered */}
          {(selectedCraft !== 'all' || activeCategory !== 'all' || maxPrice < 5000 || searchQuery.trim() !== '') && (
            <button
              onClick={handleResetFilters}
              className="ml-auto text-xs text-artisan-rani hover:underline flex items-center gap-1 font-bold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Active Search Banner */}
      {searchQuery.trim() && (
        <div className="mb-6 flex items-center justify-between bg-artisan-mango/15 border border-artisan-mango/40 px-4 py-2.5 rounded-2xl text-xs">
          <div className="flex items-center gap-2 text-artisan-navy">
            <Search className="w-3.5 h-3.5 text-artisan-rani" />
            <span>
              Showing <strong>{filteredProducts.length}</strong> result{filteredProducts.length === 1 ? '' : 's'} for{' '}
              <span className="font-bold text-artisan-rani">"{searchQuery.trim()}"</span>
            </span>
          </div>
          {onClearSearch && (
            <button
              onClick={onClearSearch}
              className="flex items-center gap-1 text-artisan-navy hover:text-artisan-rani font-bold"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlistIds.includes(prod.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-artisan-terracotta/40 p-8 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-artisan-sand flex items-center justify-center text-3xl mx-auto mb-4">
            🧵
          </div>
          <h3 className="font-serif font-bold text-xl text-artisan-navy">No artisan pieces match your filter</h3>
          <p className="text-xs text-slate-600 mt-2">
            Try adjusting your search query, price limit, or select a different category.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-5 bg-artisan-rani text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-rose-700 transition"
          >
            Clear All Filters
          </button>
        </div>
      )}

    </section>
  );
};
