import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CategoryType } from '../types';

interface CategoriesGridProps {
  onSelectCategory: (category: CategoryType) => void;
}

interface CategoryCardItem {
  id: CategoryType;
  title: string;
  hindiTitle: string;
  count: string;
  description: string;
  accentColor: string;
  bgGradient: string;
  image: string;
  tag: string;
}

const CATEGORY_ITEMS: CategoryCardItem[] = [
  {
    id: 'sofa-cover',
    title: 'Sofa Covers & Slipcovers',
    hindiTitle: 'सोफा कवर्स व रक्षक',
    count: '1 to 3+2+1+1 Seater',
    description: 'Signature gathered ruffles, quilted Kantha protectors, customized for 1 up to 7-seater sectionals.',
    accentColor: '#1A2A3A',
    bgGradient: 'from-slate-500/10 to-neutral-500/20',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
    tag: 'Seater Customization'
  },
  {
    id: 'bedsheet',
    title: 'Handcrafted Bedsheets',
    hindiTitle: 'हस्तनिर्मित चादरें',
    count: 'Flat & Fitted Elastic',
    description: 'Bengal Kantha stitch running quilts, Bagru natural block prints, Queen/King with pillow sets.',
    accentColor: '#5F8D76',
    bgGradient: 'from-emerald-500/10 to-teal-500/20',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop',
    tag: 'Pure Mulmul Cotton'
  },
  {
    id: 'cushion',
    title: 'Cushion Covers',
    hindiTitle: 'कुशन कवर्स',
    count: '30+ Designs',
    description: 'Chunky wool pompoms, mirror-work, chikankari ruffles & tufted dopamine decor.',
    accentColor: '#E21A63',
    bgGradient: 'from-pink-500/10 to-rose-500/20',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=800&auto=format&fit=crop',
    tag: 'Signature Pompoms'
  },
  {
    id: 'table-cover',
    title: 'Table Covers & Runners',
    hindiTitle: 'डाइनिंग टेबल कवर',
    count: '12+ Styles',
    description: 'Heavy duck canvas dining cloths, scalloped runners & embroidered cotton napkins.',
    accentColor: '#FFAA1D',
    bgGradient: 'from-amber-500/10 to-orange-500/20',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop',
    tag: 'Slip-Proof Fabric'
  },
  {
    id: 'fridge-cover',
    title: 'Fridge & Appliance Covers',
    hindiTitle: 'फ्रिज टॉप मैट व कवर',
    count: '18+ Variants',
    description: '6-pocket quilted organizers, handle protectors & heat-safe microwave mats.',
    accentColor: '#C2593F',
    bgGradient: 'from-orange-500/10 to-red-500/20',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
    tag: 'Viral Kitchen Hit'
  }
];

export const CategoriesGrid: React.FC<CategoriesGridProps> = ({ onSelectCategory }) => {
  const handleCategoryClick = (cat: CategoryType) => {
    onSelectCategory(cat);
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-white/60 border-y border-artisan-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase font-bold tracking-widest text-artisan-terracotta flex items-center justify-center gap-1.5">
            <span>🪡 Handpicked Collections</span>
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-artisan-navy mt-1">
            Shop by Craft & Category
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Every creation is hand-stitched by skilled women artisans in small batches — with custom seater, sheet & cushion dimensions.
          </p>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {CATEGORY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -6 }}
              onClick={() => handleCategoryClick(item.id)}
              className="group cursor-pointer rounded-3xl bg-white border border-artisan-sand p-3.5 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-artisan-sand mb-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-full text-[9px] font-bold text-artisan-navy shadow-xs">
                  {item.tag}
                </div>
                <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-artisan-navy flex items-center justify-center group-hover:bg-artisan-rani group-hover:text-white transition-colors shadow-xs">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Text Information */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-serif font-bold text-base text-artisan-navy group-hover:text-artisan-rani transition-colors">
                    {item.title.split('&')[0]}
                  </h3>
                </div>
                
                <p className="text-xs text-artisan-terracotta font-medium mb-1 font-handwriting text-base">
                  {item.hindiTitle}
                </p>

                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Subtle Bar */}
              <div className="mt-3 pt-2.5 border-t border-artisan-sand/50 flex items-center justify-between text-xs font-bold text-artisan-rani">
                <span>{item.count}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
