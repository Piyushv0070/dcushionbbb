import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Eye, ShoppingBag, Star, Sparkles, Sliders } from 'lucide-react';
import { Product } from '../../types';
import { formatINR, generateSingleProductWhatsAppUrl } from '../../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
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
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart
}) => {
  const isConfigurable = product.category === 'sofa-cover' || product.category === 'bedsheet';
  const defaultSize = product.category === 'sofa-cover' ? '4 Seater' : (product.sizes[0] || 'Standard');
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = generateSingleProductWhatsAppUrl(product, defaultSize);
    window.open(url, '_blank');
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isConfigurable) {
      // Open modal so user can pick their exact seater / style configuration
      onQuickView(product);
    } else {
      onAddToCart(product, defaultSize, {
        unitPrice: product.price,
        quantity: 1
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      onClick={() => onQuickView(product)}
      className="group cursor-pointer rounded-3xl artisan-card p-3.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Product Image Frame */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-artisan-sand mb-3">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
        />

        {/* Secondary Image on Hover if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} detail`}
            className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start">
          {product.category === 'sofa-cover' && (
            <span className="bg-black text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              <span>Sofa Slipcover</span>
            </span>
          )}
          {product.isBestseller && product.category !== 'sofa-cover' && (
            <span className="bg-artisan-rani text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-white" />
              <span>Bestseller</span>
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-artisan-mango text-artisan-navy text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
              New Arrival
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md ${
            isWishlisted
              ? 'bg-artisan-rani text-white scale-110'
              : 'bg-white/90 text-artisan-navy hover:text-artisan-rani hover:bg-white'
          }`}
          title="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Floating Quick Action Overlay on Hover */}
        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 bg-white/95 backdrop-blur-xs text-artisan-navy hover:bg-white hover:text-artisan-rani py-1.5 px-2 rounded-lg text-xs font-bold shadow-md flex items-center justify-center gap-1 transition"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Select Options</span>
          </button>

          {/* Quick WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg shadow-md transition"
            title="Enquire / Order on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Craft Technique Badge */}
          <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5 gap-2">
            <span className="truncate fabric-tag px-2 py-0.5 rounded-full text-[10px] font-bold">
              🪡 {product.craftTechnique.split('with')[0]}
            </span>
            <div className="flex items-center gap-0.5 text-amber-500 font-bold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-400 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif font-bold text-sm sm:text-base text-artisan-navy group-hover:text-artisan-rani transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Artisan & Location info */}
          <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
            <span>By {product.artisanName}</span>
            <span>•</span>
            <span className="truncate">{product.artisanLocation}</span>
          </p>
        </div>

        {/* Size Badge / Configurations teaser */}
        <div className="pt-1 flex items-center gap-1.5">
          {isConfigurable ? (
            <span className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-neutral-300">
              <Sliders className="w-2.5 h-2.5" />
              <span>{product.category === 'sofa-cover' ? '1 to 3+2+1+1 Seater' : 'Single, Queen, King'}</span>
            </span>
          ) : (
            <span className="inline-block bg-artisan-sand/80 text-artisan-navy text-[10px] font-semibold px-2 py-0.5 rounded-md">
              {product.sizes[0]}
            </span>
          )}
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 border-t border-artisan-sand/60 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif font-extrabold text-base sm:text-lg text-artisan-navy">
                {product.category === 'sofa-cover' ? 'From ₹1,199' : formatINR(product.price)}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
            </div>
            <p className="text-[9px] text-emerald-700 font-bold">Free Delivery</p>
          </div>

          {/* Quick Action Button */}
          <button
            onClick={handleAddClick}
            className="flex items-center gap-1 bg-artisan-rani hover:bg-rose-700 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-xs hover:shadow-md transition active:scale-95"
            title={isConfigurable ? 'Choose Options' : 'Add to Bag'}
          >
            {isConfigurable ? (
              <span>Customize</span>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
