import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CategoryType } from '../../types';
import { WHATSAPP_PHONE_NUMBER } from '../../utils/whatsapp';

interface HeroSectionProps {
  onSelectCategory: (cat: CategoryType) => void;
  onExploreClick: () => void;
}

interface HeroSlide {
  id: string;
  category: CategoryType;
  tabLabel: string;
  badge: string;
  title: string;
  highlight: string;
  tagline: string;
  priceTag: string;
  image: string;
  artisanQuote: string;
  artisanVillage: string;
  features: string[];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'sofa-hero',
    category: 'sofa-cover',
    tabLabel: 'Sofa Covers',
    badge: 'Signature Dopamine Decor 🛋️',
    title: 'Dress Your Couch in',
    highlight: 'Romantic Cotton Ruffles',
    tagline: 'Customized for 1-Seater up to 3+2+1+1 Sectionals. Choose Only Seat, Combined Back, or Separate styles with optional matching handrest wraps — handcrafted in joyful small batches.',
    priceTag: 'From ₹1,199',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop',
    artisanQuote: 'Tailored to your exact sofa seater configuration',
    artisanVillage: 'Gurugram & Barmer Hub',
    features: ['10 Seater Custom Sizes', '3 Tailored Styles', 'Optional Handrest Sleeves']
  },
  {
    id: 'bedsheet-hero',
    category: 'bedsheet',
    tabLabel: 'Kantha Bedsheets',
    badge: '18 Days of Needlework 🪡',
    title: 'Sleep in Cloud-Soft',
    highlight: 'Hand-Stitched Mulmul',
    tagline: 'Bengal Kantha running stitches across breathable 100% pure mulmul cotton. Available in Flat Sheet or 360° Fitted Elastic for up to 12" mattress depth.',
    priceTag: 'From ₹1,699',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop',
    artisanQuote: 'Over 65,000 gentle running stitches per piece',
    artisanVillage: 'Shantiniketan, Bengal',
    features: ['Flat & Fitted Elastic Options', 'Single, Queen & King', 'Matching Pillow Sets']
  },
  {
    id: 'cushion-hero',
    category: 'cushion',
    tabLabel: 'Pompom Cushions',
    badge: 'Raw Mango Vibes 🥭',
    title: 'Infuse Pure Joy into',
    highlight: 'Every Living Corner',
    tagline: 'Handcrafted cushion covers featuring oversized wool pompoms, shadow chikankari & authentic Kutch mirror-work. Hand-embroidered in joyful small batches.',
    priceTag: 'From ₹699',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    artisanQuote: '16 fluffy pompoms rolled by hand for each cushion',
    artisanVillage: 'Barmer, Rajasthan',
    features: ['100% Pre-washed Slub Cotton', 'Hidden YKK Zip', 'Real Wool Pompoms']
  },
  {
    id: 'table-hero',
    category: 'table-cover',
    tabLabel: 'Table Covers',
    badge: 'Festive Dining Magic ✨',
    title: 'Gather Around Heirlooms',
    highlight: 'Made for Conversations',
    tagline: 'Heavy duck-canvas table covers and scalloped runners with botanical embroidery & corner tassels that keep your dining table regal and slip-proof.',
    priceTag: 'From ₹899',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1000&auto=format&fit=crop',
    artisanQuote: 'Colorfast tested for festive Indian curries & hot chai',
    artisanVillage: 'Rampur, Uttar Pradesh',
    features: ['Slip-Resistant Heavy Canvas', '4 & 6-Seater Sizes', 'Hand-Tied Cotton Tassels']
  },
  {
    id: 'fridge-hero',
    category: 'fridge-cover',
    tabLabel: 'Fridge Covers',
    badge: 'Viral Kitchen Essential 🧊',
    title: 'Protect Your Fridge in',
    highlight: '6-Pocket Quilted Charm',
    tagline: 'Shield your refrigerator from scratches, dust and kitchen grease. Features 6 deep embroidered storage pockets for grocery bills, pens, spoons, and scissors.',
    priceTag: 'From ₹499',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop',
    artisanQuote: '6 organizer pockets with handmade tassel trims',
    artisanVillage: 'Indore, Madhya Pradesh',
    features: ['Anti-Skid Foam Core', 'Universal Single/Double Door', 'Scratch & Dust Proof']
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory, onExploreClick }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const slide = HERO_SLIDES[activeSlideIndex];

  return (
    <section className="relative overflow-hidden pt-6 pb-14 lg:pt-10 lg:pb-20 bg-gradient-to-b from-[#FFF9F2] via-[#FFF3E6] to-[#FFF9F2]">
      
      {/* Decorative Floating Background Shapes */}
      <div className="absolute top-12 left-6 w-32 h-32 rounded-full bg-artisan-pink/10 blur-2xl pointer-events-none animate-float-slow"></div>
      <div className="absolute bottom-16 right-10 w-48 h-48 rounded-full bg-artisan-mango/15 blur-3xl pointer-events-none animate-float-slow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Interactive Category Selector Pills on Top of Hero */}
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex p-1.5 bg-white/90 backdrop-blur-md rounded-full shadow-sm border border-artisan-sand/80 max-w-full overflow-x-auto scrollbar-none">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveSlideIndex(idx);
                  onSelectCategory(s.category);
                }}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                  activeSlideIndex === idx
                    ? 'text-white shadow-2xs'
                    : 'text-artisan-navy hover:text-artisan-rani'
                }`}
              >
                {activeSlideIndex === idx && (
                  <motion.div
                    layoutId="heroTabIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-artisan-rani to-artisan-pink rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span>{s.tabLabel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Typography, Badges & Interactive CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Animated Pill Badge */}
            <motion.div
              key={slide.badge}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-artisan-mango/20 border border-artisan-mango/50 px-4 py-1.5 rounded-full text-xs font-bold text-amber-900 shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500 animate-spin-slow" />
              <span>{slide.badge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-artisan-rani"></span>
              <span className="text-artisan-rani font-extrabold">{slide.priceTag}</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black text-artisan-navy leading-[1.15] tracking-tight">
                {slide.title} <br className="hidden sm:inline" />
                <span className="relative inline-block text-artisan-rani font-display italic">
                  {slide.highlight}
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-artisan-mango" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                    <path d="M2 9C50 3 150 2 198 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle / Philosophy */}
            <p className="text-sm sm:text-base md:text-lg text-slate-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {slide.tagline}
            </p>

            {/* Handcrafted Features Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {slide.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-artisan-sand text-xs font-semibold text-artisan-navy shadow-2xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons: WhatsApp & Shop Catalog */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <button
                onClick={() => {
                  onSelectCategory(slide.category);
                  onExploreClick();
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-black hover:bg-neutral-800 text-white px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <span>Shop {slide.tabLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(`Namaste Embroide X Cushion team! I am interested in ${slide.title} ${slide.highlight} (${slide.priceTag}). Please show me available sizes and colors!`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Trust Badges & Artisan Metric */}
            <div className="pt-6 border-t border-artisan-sand/80 grid grid-cols-3 gap-2 text-center lg:text-left">
              <div>
                <p className="font-serif font-black text-xl sm:text-2xl text-artisan-rani">40+ </p>
                <p className="text-[11px] sm:text-xs text-artisan-navy font-semibold">Women Artisans</p>
              </div>
              <div>
                <p className="font-serif font-black text-xl sm:text-2xl text-artisan-mango">12,500+</p>
                <p className="text-[11px] sm:text-xs text-artisan-navy font-semibold">Happy Homes</p>
              </div>
              <div>
                <p className="font-serif font-black text-xl sm:text-2xl text-emerald-700">4.9 ★</p>
                <p className="text-[11px] sm:text-xs text-artisan-navy font-semibold">Google & WA Rating</p>
              </div>
            </div>

          </div>

          {/* Right Column: Animated Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-5 -right-3 sm:-top-8 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 z-20 pointer-events-none"
            >
              <div className="w-full h-full rounded-full bg-artisan-mango text-white flex items-center justify-center p-2 text-center text-[9px] font-black uppercase tracking-tighter embroidery-hoop">
                <span className="leading-tight">100% Handcrafted • Pure Cotton •</span>
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -15 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative rounded-3xl p-3.5 artisan-card-stitched shadow-2xl overflow-hidden group"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-artisan-sand">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>

                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-extrabold text-artisan-navy shadow-md flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Ready for Dispatch in 24h</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-lg border border-artisan-sand">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-artisan-rani text-white flex items-center justify-center text-sm font-bold shrink-0">
                        🪡
                      </div>
                      <div>
                        <p className="text-xs font-bold text-artisan-navy italic leading-snug">
                          "{slide.artisanQuote}"
                        </p>
                        <p className="text-[10px] font-semibold text-artisan-terracotta mt-0.5">
                          Craft Cluster: {slide.artisanVillage}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Thumbnails strip */}
                <div className="grid grid-cols-5 gap-1.5 pt-3">
                  {HERO_SLIDES.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      onClick={() => {
                        setActiveSlideIndex(idx);
                        onSelectCategory(thumb.category);
                      }}
                      className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all ${
                        activeSlideIndex === idx
                          ? 'border-artisan-rani ring-2 ring-artisan-rani/30 scale-102'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={thumb.image} alt={thumb.tabLabel} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/20"></div>
                      <span className="absolute bottom-0.5 left-0.5 right-0.5 text-[8px] font-bold text-white truncate text-center bg-black/60 rounded px-0.5">
                        {thumb.tabLabel.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>

      <div className="w-full mt-10 flex items-center justify-center">
        <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#FFFDF8] border border-dashed border-artisan-clay/40 shadow-2xs">
          <span className="text-artisan-clay/60 text-xs">🪡</span>
          <span className="font-handwriting text-lg text-artisan-terracotta font-bold">hand-stitched with love in rural Bharat</span>
          <span className="text-artisan-clay/60 text-xs">🧵</span>
        </div>
      </div>

    </section>
  );
};
