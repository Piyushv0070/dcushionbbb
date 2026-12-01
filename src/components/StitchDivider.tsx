import React from 'react';

interface StitchDividerProps {
  label?: string;
}

export const StitchDivider: React.FC<StitchDividerProps> = ({ label }) => {
  return (
    <div className="w-full py-4 flex items-center justify-center overflow-hidden select-none">
      <div className="max-w-5xl w-full px-4 flex items-center gap-3">
        <div className="flex-1 border-t-2 border-dashed border-artisan-clay/30" />
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7EB] border border-dashed border-artisan-clay/40 text-artisan-clay shadow-2xs">
          {/* Handcrafted Floral Embroidery SVG */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="text-artisan-rani shrink-0"
          >
            <circle cx="12" cy="12" r="2.5" fill="#FFAA1D" />
            <ellipse cx="12" cy="5.5" rx="2.2" ry="3.5" fill="currentColor" opacity="0.85" />
            <ellipse cx="12" cy="18.5" rx="2.2" ry="3.5" fill="currentColor" opacity="0.85" />
            <ellipse cx="5.5" cy="12" rx="3.5" ry="2.2" fill="currentColor" opacity="0.85" />
            <ellipse cx="18.5" cy="12" rx="3.5" ry="2.2" fill="currentColor" opacity="0.85" />
          </svg>
          {label && (
            <span className="font-handwriting text-base sm:text-lg font-bold text-artisan-terracotta tracking-wide">
              {label}
            </span>
          )}
          <span className="text-xs">🪡</span>
        </div>
        <div className="flex-1 border-t-2 border-dashed border-artisan-clay/30" />
      </div>
    </div>
  );
};
