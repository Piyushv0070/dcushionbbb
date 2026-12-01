import React from 'react';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface PageBreadcrumbBarProps {
  onBack: () => void;
  onHome: () => void;
  items: BreadcrumbItem[];
  backLabel?: string;
}

export const PageBreadcrumbBar: React.FC<PageBreadcrumbBarProps> = ({
  onBack,
  onHome,
  items,
  backLabel = 'Back'
}) => {
  return (
    <div className="bg-[#FFFDF8]/90 border-b border-dashed border-artisan-clay/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Prominent Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 bg-white hover:bg-artisan-sand/70 text-artisan-navy hover:text-artisan-rani border border-artisan-sand px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs transition-all active:scale-95"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>

        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center gap-1 text-slate-500 hover:text-artisan-rani font-semibold transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {item.onClick && !isLast ? (
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="text-slate-600 hover:text-artisan-rani font-semibold transition truncate max-w-[160px]"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span className="font-bold text-artisan-navy truncate max-w-[220px]">
                    {item.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
