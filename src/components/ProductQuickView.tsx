import React, { useState, useMemo } from 'react';
import { X, Star, ShoppingBag, MessageCircle, Heart, Check, Sparkles, ShieldCheck, Truck, Plus, Minus } from 'lucide-react';
import { Product } from '../types';
import { formatINR, generateSingleProductWhatsAppUrl } from '../utils/whatsapp';
import { calculateConfiguredPrice, SOFA_SIZES, SOFA_STYLES, SOFA_HANDRESTS, BEDSHEET_SIZES, BEDSHEET_STYLES, BEDSHEET_PILLOW_OPTIONS } from '../utils/pricing';

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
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
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onInstantBuy: (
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

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  onInstantBuy
}) => {
  if (!isOpen || !product) return null;

  const isSofaCover = product.category === 'sofa-cover';
  const isBedsheet = product.category === 'bedsheet';

  // Config State
  const [selectedImage, setSelectedImage] = useState<string>(product.images[0]);
  const [selectedSize, setSelectedSize] = useState<string>(() => {
    if (isSofaCover) return '4 Seater'; // Default to 4 Seater like in kachchaaam.com screenshot
    return product.sizes[0] || 'Standard';
  });

  // Style State
  const [selectedStyle, setSelectedStyle] = useState<string>(() => {
    if (isSofaCover) return 'Only Seat'; // Default like screenshot
    if (isBedsheet) return 'Flat Sheet (Standard)';
    return '';
  });

  // Handrest State (for Sofa Cover)
  const [selectedHandrest, setSelectedHandrest] = useState<string>('Not Required'); // Default like screenshot

  // Pillow Option State (for Bedsheet)
  const [selectedPillowOption, setSelectedPillowOption] = useState<string>('With 2 Pillow Covers');

  // Quantity State
  const [quantity, setQuantity] = useState<number>(1);
  const [customNote, setCustomNote] = useState<string>('');
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  // Dynamic Price Calculation
  const unitPrice = useMemo(() => {
    return calculateConfiguredPrice(
      product,
      selectedSize,
      isSofaCover ? selectedStyle : isBedsheet ? selectedStyle : undefined,
      isSofaCover ? selectedHandrest : undefined,
      isBedsheet ? selectedPillowOption : undefined
    );
  }, [product, selectedSize, selectedStyle, selectedHandrest, selectedPillowOption, isSofaCover, isBedsheet]);

  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const currentConfig = {
    style: isSofaCover ? selectedStyle : isBedsheet ? selectedStyle : undefined,
    handrest: isSofaCover ? selectedHandrest : undefined,
    pillowOption: isBedsheet ? selectedPillowOption : undefined,
    customNote: customNote.trim() || undefined,
    unitPrice,
    quantity
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, currentConfig);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleDirectWhatsApp = () => {
    const url = generateSingleProductWhatsAppUrl(product, selectedSize, currentConfig);
    window.open(url, '_blank');
  };

  const handleBuyNow = () => {
    onInstantBuy(product, selectedSize, currentConfig);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-artisan-sand max-h-[94vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-artisan-navy hover:bg-artisan-sand flex items-center justify-center shadow-md transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 p-5 bg-artisan-sand/20 flex flex-col justify-between">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-artisan-sand mb-3">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {discountPercent > 0 && (
              <span className="absolute top-3 left-3 bg-artisan-rani text-white text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                {discountPercent}% OFF
              </span>
            )}
            <button
              onClick={() => onToggleWishlist(product)}
              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition shadow-md ${
                isWishlisted
                  ? 'bg-artisan-rani text-white'
                  : 'bg-white/90 text-artisan-navy hover:text-artisan-rani'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImage === img
                      ? 'border-black ring-2 ring-black/10 scale-102'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Artisan Credit Card */}
          <div className="mt-4 p-3 bg-white rounded-xl border border-artisan-sand flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-artisan-rani/10 text-artisan-rani flex items-center justify-center font-bold text-lg">
              🪡
            </div>
            <div>
              <p className="text-xs font-bold text-artisan-navy">Handcrafted by {product.artisanName}</p>
              <p className="text-[11px] text-artisan-terracotta">{product.artisanLocation}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Exact kachchaaam.com Options Selector */}
        <div className="md:w-1/2 p-6 overflow-y-auto max-h-[88vh] space-y-4">
          
          {/* Header & Title */}
          <div>
            <h2 className="font-serif font-black text-xl sm:text-2xl text-artisan-navy leading-snug">
              {product.name}
            </h2>
            {product.hindiName && (
              <p className="font-handwriting text-lg text-artisan-rani font-bold">
                {product.hindiName}
              </p>
            )}

            {/* Rating Stars (5 Golden Stars like kachchaaam.com screenshot) */}
            <div className="flex items-center gap-1 mt-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
              <span className="text-xs font-bold text-slate-600 ml-1.5">
                ({product.reviewCount} customer reviews)
              </span>
            </div>
          </div>

          {/* Price Header (e.g. 3,199.00 like screenshot) */}
          <div className="pb-2 border-b border-artisan-sand/60">
            <div className="flex items-baseline gap-2">
              <span className="font-serif font-black text-3xl text-neutral-900 tracking-tight">
                {unitPrice.toLocaleString('en-IN')}.00
              </span>
              <span className="text-sm font-semibold text-neutral-500">INR</span>
              {product.originalPrice > unitPrice && (
                <span className="text-xs text-neutral-400 line-through ml-1">
                  MRP {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-500 mt-0.5">Shipping calculated at checkout.</p>
          </div>

          {/* 1. SELECT SIZE (Sofa: 1 Seater, 2 Seater, 3 Seater, 4 Seater, 2+2, 3+2, etc.) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-neutral-800 tracking-wide">
              Select Size
            </label>
            <div className="flex flex-wrap gap-2">
              {(isSofaCover ? SOFA_SIZES : isBedsheet ? BEDSHEET_SIZES : product.sizes).map((sz) => {
                const isSelected = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      isSelected
                        ? 'bg-black text-white border-black shadow-xs font-bold'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. STYLE SELECTOR (Only Seat, Seat and Back Combined, Seat and Back Separate) */}
          {(isSofaCover || isBedsheet) && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-800 tracking-wide">
                {isSofaCover ? 'Style' : 'Fitted / Sheet Style'}
              </label>
              <div className="flex flex-wrap gap-2">
                {(isSofaCover ? SOFA_STYLES : BEDSHEET_STYLES).map((st) => {
                  const isSelected = selectedStyle === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStyle(st)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-xs font-bold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. HANDREST (For Sofa Cover: Not Required / Required) */}
          {isSofaCover && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-800 tracking-wide">
                Handrest
              </label>
              <div className="flex flex-wrap gap-2">
                {SOFA_HANDRESTS.map((hr) => {
                  const isSelected = selectedHandrest === hr;
                  return (
                    <button
                      key={hr}
                      type="button"
                      onClick={() => setSelectedHandrest(hr)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-xs font-bold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {hr}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. PILLOW COVERS (For Bedsheet) */}
          {isBedsheet && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-800 tracking-wide">
                Pillow Covers
              </label>
              <div className="flex flex-wrap gap-2">
                {BEDSHEET_PILLOW_OPTIONS.map((po) => {
                  const isSelected = selectedPillowOption === po;
                  return (
                    <button
                      key={po}
                      type="button"
                      onClick={() => setSelectedPillowOption(po)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-xs font-bold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {po}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. QUANTITY SELECTOR [ - ] 1 [ + ] (Exact like screenshot) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-neutral-800 tracking-wide">
              Quantity
            </label>
            <div className="inline-flex items-center border border-neutral-300 rounded-xl bg-white overflow-hidden shadow-2xs">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-neutral-100 text-neutral-700 transition"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-12 text-center text-xs font-black text-neutral-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                className="w-10 h-10 flex items-center justify-center hover:bg-neutral-100 text-neutral-700 transition"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Custom Monogram / Dimension Note (Optional) */}
          <div className="bg-artisan-sand/30 p-3 rounded-2xl border border-artisan-sand/80">
            <label className="block text-xs font-bold text-artisan-navy flex items-center justify-between mb-1">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-artisan-rani" />
                <span>Custom Dimensions / Monogram Note:</span>
              </span>
              <span className="text-[10px] text-artisan-terracotta">Free tailoring</span>
            </label>
            <input
              type="text"
              placeholder="e.g. My sofa has a left-side chaise, or mattress height is 9.5 inches"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              className="w-full bg-white text-xs text-artisan-navy px-3 py-2 rounded-xl border border-artisan-sand focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          {/* 6. EXACT kachchaaam.com ACTION BUTTONS */}
          <div className="space-y-2.5 pt-2">
            
            {/* ADD TO CART (Exact Black Button with Shopping Cart Icon) */}
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide shadow-md transition-all active:scale-[0.99]"
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>ADDED TO CART!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </>
              )}
            </button>

            {/* BUY NOW (Razorpay) */}
            <button
              onClick={handleBuyNow}
              className="w-full flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-black border-2 border-black py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide shadow-xs transition-all active:scale-[0.99]"
            >
              <span>BUY NOW</span>
            </button>

            {/* DIRECT WHATSAPP ORDER (With Floating Icon Representation) */}
            <button
              onClick={handleDirectWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-2xl font-bold text-xs sm:text-sm tracking-wide shadow-sm transition"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Order Configured Piece on WhatsApp</span>
            </button>

          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-artisan-terracotta" />
              <span>Dispatch in 24–48 Hours</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>7 Days Easy Return & Exchange</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
