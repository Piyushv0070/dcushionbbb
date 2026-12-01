import React from 'react';

const CRAFT_ITEMS = [
  '🪡 Bengal Kantha Running Stitch',
  '🧶 Hand-Rolled Wool Pompoms',
  '🌸 Lucknowi Shadow Chikankari',
  '✨ Kutch Real Shisha Mirror Work',
  '🎨 Jaipur Bagru Natural Block Prints',
  '🧵 100% Pure Pre-Washed Cotton',
  '🏡 Small-Batch Artisan Craftsmanship'
];

export const CraftMarquee: React.FC = () => {
  return (
    <div className="bg-[#4B281E] text-[#FFF4E4] py-2.5 border-y-2 border-dashed border-[#FFAA1D]/50 overflow-hidden select-none">
      <div className="flex w-max animate-marquee">
        {[...CRAFT_ITEMS, ...CRAFT_ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 px-5 text-xs font-bold tracking-wider uppercase whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="text-artisan-mango text-sm">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
