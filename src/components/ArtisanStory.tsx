import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, MapPin, Award } from 'lucide-react';
import { ARTISAN_STORIES } from '../data/artisan';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

export const ArtisanStory: React.FC = () => {
  return (
    <section className="py-16 bg-[#FFF4E8] border-b border-artisan-sand relative overflow-hidden">
      
      {/* Background Decorative Needle Thread Elements */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-artisan-rani/15 border border-artisan-rani/30 px-3.5 py-1 rounded-full text-xs font-bold text-artisan-rani mb-2">
            <Heart className="w-3.5 h-3.5 fill-artisan-rani" />
            <span>The Heart of Embroide X Cushion</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-artisan-navy">
            Crafted by Women Artisans, <br />
            <span className="text-artisan-rani font-display italic">Cherished in Your Happy Home</span>
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Just like <em>kachchaaam.com</em>, we reject mass-produced factory prints. Every cushion, bedsheet, and cover is handcrafted in small artisan clusters across India, providing dignified financial independence to 40+ women.
          </p>
        </div>

        {/* 3 Artisan Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTISAN_STORIES.map((artisan, index) => (
            <motion.div
              key={artisan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="bg-white rounded-3xl p-5 border border-artisan-sand shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-artisan-sand">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-artisan-navy shadow-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-artisan-terracotta" />
                    <span>{artisan.location.split('(')[0]}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif font-black text-lg text-artisan-navy">{artisan.name}</h3>
                    <span className="text-[10px] bg-artisan-mango/20 text-amber-900 font-extrabold px-2 py-0.5 rounded-full">
                      {artisan.experience}
                    </span>
                  </div>
                  <p className="text-xs text-artisan-terracotta font-semibold">{artisan.craft}</p>
                </div>

                <p className="text-xs text-slate-600 italic mt-3 bg-artisan-cream p-3 rounded-xl border border-artisan-sand/60">
                  "{artisan.quote}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-artisan-sand/60 flex items-center gap-2 text-xs text-emerald-800 font-bold">
                <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Impact: {artisan.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4 Steps Craft Journey */}
        <div className="mt-14 pt-10 border-t border-artisan-sand/80">
          <p className="text-xs font-bold uppercase tracking-widest text-center text-artisan-terracotta mb-6">
            Our 4-Stage Handcrafted Craft Rhythm
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-white/80 rounded-2xl border border-artisan-sand">
              <span className="text-2xl">🌱</span>
              <h4 className="font-serif font-bold text-sm text-artisan-navy mt-1">1. Pure Cotton</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Ethically sourced breathable mulmul & slub canvas</p>
            </div>
            <div className="p-4 bg-white/80 rounded-2xl border border-artisan-sand">
              <span className="text-2xl">✏️</span>
              <h4 className="font-serif font-bold text-sm text-artisan-navy mt-1">2. Freehand Tracing</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Motifs drawn by village master stencil artists</p>
            </div>
            <div className="p-4 bg-white/80 rounded-2xl border border-artisan-sand">
              <span className="text-2xl">🪡</span>
              <h4 className="font-serif font-bold text-sm text-artisan-navy mt-1">3. Needlework</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Weeks of patient running stitch & chikankari</p>
            </div>
            <div className="p-4 bg-white/80 rounded-2xl border border-artisan-sand">
              <span className="text-2xl">🧶</span>
              <h4 className="font-serif font-bold text-sm text-artisan-navy mt-1">4. Pompoms & Tassels</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Hand-rolled wool trims stitched to perfection</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
