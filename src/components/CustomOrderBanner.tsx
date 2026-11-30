import React from 'react';
import { MessageCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

export const CustomOrderBanner: React.FC = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-artisan-navy via-[#1F3347] to-artisan-navy text-white relative overflow-hidden">
      {/* Decorative stitches */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-artisan-rani/20 border border-artisan-rani/40 px-3 py-1 rounded-full text-xs font-bold text-pink-300">
              <Sparkles className="w-3.5 h-3.5 text-artisan-mango" />
              <span>Bespoke WhatsApp Atelier</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black">
              Need a Custom Cushion Size or <br />
              <span className="text-artisan-mango font-display italic">Personalized Initials Embroidered?</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Have odd-sized sofa cushions, custom dining tables, or want your wedding anniversary initials hand-embroidered? Chat directly with our master artisans on WhatsApp. We draft, sample, and ship custom pieces within 5–7 days!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Any Custom Dimensions</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Free Name / Monogram Stitching</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Custom Pompom Color Combinations</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Namaste! I would like to enquire about a custom size embroidery order for my home.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white px-7 py-4 rounded-full font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl hover:scale-105 transition-all text-center"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Chat on WhatsApp for Custom Order</span>
            </a>
            <p className="text-[11px] text-slate-400 mt-2">
              Average response time: <strong>Under 5 minutes</strong>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
