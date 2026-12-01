import React, { useState, useMemo, useEffect } from 'react';
import {
  Star,
  ShoppingBag,
  MessageCircle,
  Heart,
  Check,
  Sparkles,
  ShieldCheck,
  Truck,
  Plus,
  Minus,
  CheckCircle2
} from 'lucide-react';
import { CategoryType, Product } from '../types';
import { formatINR, generateSingleProductWhatsAppUrl } from '../utils/whatsapp';
import {
  calculateConfiguredPrice,
  SOFA_SIZES,
  SOFA_STYLES,
  SOFA_HANDRESTS,
  BEDSHEET_SIZES,
  BEDSHEET_STYLES,
  BEDSHEET_PILLOW_OPTIONS
} from '../utils/pricing';
import { PageBreadcrumbBar } from '../components/common/PageBreadcrumbBar';
import { ProductCard } from '../components/shop/ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onHome: () => void;
  onNavigateCategory: (cat: CategoryType) => void;
  onNavigateProduct: (productId: string) => void;
  isWishlisted: boolean;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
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

const CATEGORY_LABELS: Record<CategoryType, string> = {
  all: 'All Creations',
  'sofa-cover': 'Sofa Covers',
  bedsheet: 'Handcrafted Bedsheets',
  cushion: 'Cushion Covers',
  'table-cover': 'Table Covers & Runners',
  'fridge-cover': 'Fridge & Appliance Covers'
};

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  onBack,
  onHome,
  onNavigateCategory,
  onNavigateProduct,
  isWishlisted,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onInstantBuy
}) => {
  const isSofaCover = product.category === 'sofa-cover';
  const isBedsheet = product.category === 'bedsheet';

  const [selectedImage, setSelectedImage] = useState<string>(product.images[0]);
  const [selectedSize, setSelectedSize] = useState<string>(
    isSofaCover ? '4 Seater' : product.sizes[0] || 'Standard'
  );
  const [selectedStyle, setSelectedStyle] = useState<string>(
    isSofaCover ? 'Only Seat' : isBedsheet ? 'Flat Sheet (Standard)' : ''
  );
  const [selectedHandrest, setSelectedHandrest] = useState<string>('Not Required');
  const [selectedPillowOption, setSelectedPillowOption] = useState<string>('With 2 Pillow Covers');
  const [quantity, setQuantity] = useState<number>(1);
  const [customNote, setCustomNote] = useState<string>('');
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'features' | 'care' | 'craft'>('features');

  // Reset state whenever navigating between different products
  useEffect(() => {
    setSelectedImage(product.images[0]);
    setSelectedSize(isSofaCover ? '4 Seater' : product.sizes[0] || 'Standard');
    setSelectedStyle(isSofaCover ? 'Only Seat' : isBedsheet ? 'Flat Sheet (Standard)' : '');
    setSelectedHandrest('Not Required');
    setSelectedPillowOption('With 2 Pillow Covers');
    setQuantity(1);
    setCustomNote('');
    setAddedAnimation(false);
  }, [product.id, product.images, product.sizes, isSofaCover, isBedsheet]);

  const unitPrice = useMemo(() => {
    return calculateConfiguredPrice(
      product,
      selectedSize,
      isSofaCover || isBedsheet ? selectedStyle : undefined,
      isSofaCover ? selectedHandrest : undefined,
      isBedsheet ? selectedPillowOption : undefined
    );
  }, [product, selectedSize, selectedStyle, selectedHandrest, selectedPillowOption, isSofaCover, isBedsheet]);

  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const currentConfig = {
    style: isSofaCover || isBedsheet ? selectedStyle : undefined,
    handrest: isSofaCover ? selectedHandrest : undefined,
    pillowOption: isBedsheet ? selectedPillowOption : undefined,
    customNote: customNote.trim() || undefined,
    unitPrice,
    quantity
  };

  const relatedProducts = useMemo(() => {
    const sameCategory = allProducts.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = allProducts.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [allProducts, product.id, product.category]);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, currentConfig);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleDirectWhatsApp = () => {
    const url = generateSingleProductWhatsAppUrl(product, selectedSize, currentConfig);
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-[70vh]">
      <PageBreadcrumbBar
        onBack={onBack}
        onHome={onHome}
        backLabel="Back"
        items={[
          {
            label: CATEGORY_LABELS[product.category],
            onClick: () => onNavigateCategory(product.category)
          },
          { label: product.name }
        ]}
      />

      <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Product Card */}
        <div className="artisan-card-stitched rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Gallery Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-artisan-sand border border-artisan-sand shadow-sm">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discountPercent > 0 && (
                <span className="absolute top-3.5 left-3.5 bg-artisan-rani text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  {discountPercent}% OFF
                </span>
              )}
              <button
                type="button"
                onClick={() => onToggleWishlist(product)}
                className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center transition shadow-md ${
                  isWishlisted
                    ? 'bg-artisan-rani text-white'
                    : 'bg-white/95 text-artisan-navy hover:text-artisan-rani'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                      selectedImage === img
                        ? 'border-black ring-2 ring-black/15'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="view" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Artisan Badge */}
            <div className="p-4 bg-[#FFF7EC] rounded-2xl border border-dashed border-artisan-clay/40 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-artisan-rani/15 text-artisan-rani flex items-center justify-center text-xl shrink-0">
                🪡
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-artisan-navy">
                  Handcrafted by {product.artisanName}
                </p>
                <p className="text-xs text-artisan-terracotta">
                  {product.artisanLocation} • {product.craftTechnique}
                </p>
              </div>
            </div>
          </div>

          {/* Right Configurator & Details Column */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="inline-block fabric-tag px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-2">
                {CATEGORY_LABELS[product.category]}
              </span>
              <h1 className="font-serif font-black text-2xl sm:text-3xl text-artisan-navy leading-snug">
                {product.name}
              </h1>
              {product.hindiName && (
                <p className="font-handwriting text-xl text-artisan-rani font-bold mt-0.5">
                  {product.hindiName}
                </p>
              )}

              <div className="flex items-center gap-1 mt-2 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-xs font-bold text-slate-600 ml-1.5">
                  {product.rating} ({product.reviewCount} verified reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="pb-3 border-b border-artisan-sand">
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif font-black text-3xl text-neutral-900">
                  {unitPrice.toLocaleString('en-IN')}.00
                </span>
                <span className="text-sm font-bold text-neutral-500">INR</span>
                {product.originalPrice > unitPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    MRP {formatINR(product.originalPrice)}
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                Inclusive of taxes • Free shipping above ₹999
              </p>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{product.description}</p>

            {/* Size Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-800">Select Size</label>
              <div className="flex flex-wrap gap-2">
                {(isSofaCover ? SOFA_SIZES : isBedsheet ? BEDSHEET_SIZES : product.sizes).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      selectedSize === sz
                        ? 'bg-black text-white border-black font-bold'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Style Selector (Sofa & Bedsheet) */}
            {(isSofaCover || isBedsheet) && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-800">
                  {isSofaCover ? 'Style' : 'Fitted / Sheet Style'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {(isSofaCover ? SOFA_STYLES : BEDSHEET_STYLES).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStyle(st)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        selectedStyle === st
                          ? 'bg-black text-white border-black font-bold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Handrest (Sofa Cover) */}
            {isSofaCover && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-800">Handrest</label>
                <div className="flex flex-wrap gap-2">
                  {SOFA_HANDRESTS.map((hr) => (
                    <button
                      key={hr}
                      type="button"
                      onClick={() => setSelectedHandrest(hr)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        selectedHandrest === hr
                          ? 'bg-black text-white border-black font-bold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {hr}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Pillow Covers (Bedsheet) */}
            {isBedsheet && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-800">Pillow Covers</label>
                <div className="flex flex-wrap gap-2">
                  {BEDSHEET_PILLOW_OPTIONS.map((po) => (
                    <button
                      key={po}
                      type="button"
                      onClick={() => setSelectedPillowOption(po)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        selectedPillowOption === po
                          ? 'bg-black text-white border-black font-bold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {po}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-800">Quantity</label>
              <div className="inline-flex items-center border border-neutral-300 rounded-xl bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-neutral-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-12 text-center text-xs font-black">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-neutral-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Custom Note */}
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
                placeholder="e.g. Left chaise sofa, 9-inch mattress height, or monogram initials"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="w-full bg-white text-xs text-artisan-navy px-3 py-2 rounded-xl border border-artisan-sand focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white py-3.5 px-6 rounded-2xl font-bold text-sm shadow-md transition"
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

              <button
                type="button"
                onClick={() => onInstantBuy(product, selectedSize, currentConfig)}
                className="w-full flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-black border-2 border-black py-3.5 px-6 rounded-2xl font-bold text-sm transition"
              >
                <span>BUY NOW (RAZORPAY)</span>
              </button>

              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-2xl font-bold text-xs sm:text-sm shadow-sm transition"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order Configured Piece on WhatsApp</span>
              </button>
            </div>

            {/* Tabs for Features / Care / Fabric */}
            <div className="pt-4 border-t border-artisan-sand">
              <div className="flex gap-2 mb-3">
                {[
                  { id: 'features', label: 'Key Features' },
                  { id: 'care', label: 'Wash & Care' },
                  { id: 'craft', label: 'Fabric & Dimensions' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                      activeTab === tab.id
                        ? 'bg-artisan-navy text-white'
                        : 'bg-artisan-sand/60 text-artisan-navy hover:bg-artisan-sand'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'features' && (
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'care' && (
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {product.careInstructions.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-artisan-terracotta">✦</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'craft' && (
                <div className="text-xs text-slate-700 space-y-1.5">
                  <p><strong>Fabric:</strong> {product.fabric}</p>
                  <p><strong>Dimensions:</strong> {product.dimensions}</p>
                  <p><strong>Available Colors:</strong> {product.colors.join(', ')}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-artisan-terracotta" />
                <span>Dispatch in 24–48 Hours</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Pure Cotton Guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Handcrafted Products */}
        <div className="mt-14">
          <h2 className="font-serif font-black text-2xl text-artisan-navy mb-6">
            Pair It With More Handcrafted Pieces
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={(p) => onNavigateProduct(p.id)}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
