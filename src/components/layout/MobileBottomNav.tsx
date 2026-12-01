import React from 'react';
import { Home, Store, Palette, Instagram, ShoppingBag } from 'lucide-react';
import { PageKind } from '../../hooks/useAppNavigation';

interface MobileBottomNavProps {
  currentPage: PageKind;
  cartCount: number;
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateCustomize: () => void;
  onNavigateReels: () => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  cartCount,
  onNavigateHome,
  onNavigateShop,
  onNavigateCustomize,
  onNavigateReels,
  onOpenCart
}) => {
  const navItems = [
    {
      label: 'Home',
      icon: Home,
      active: currentPage === 'home',
      onClick: onNavigateHome
    },
    {
      label: 'Shop',
      icon: Store,
      active: currentPage === 'shop' || currentPage === 'product',
      onClick: onNavigateShop
    },
    {
      label: 'Custom',
      icon: Palette,
      active: currentPage === 'customize',
      onClick: onNavigateCustomize
    },
    {
      label: 'Reels',
      icon: Instagram,
      active: currentPage === 'reels',
      onClick: onNavigateReels
    }
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-2.5 right-2.5 sm:left-4 sm:right-4 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t-2 border-dashed border-artisan-clay/40 shadow-[0_-4px_20px_rgba(30,36,43,0.08)]"
    >
      <div className="grid grid-cols-5 h-14 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`flex flex-col items-center justify-center gap-0.5 h-full transition-colors ${
                item.active ? 'text-artisan-rani font-bold' : 'text-slate-600 hover:text-artisan-navy'
              }`}
            >
              <Icon className={`w-4 h-4 ${item.active ? 'stroke-[2.5]' : ''}`} />
              <span className="text-[10px] leading-none">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenCart}
          className="flex flex-col items-center justify-center gap-0.5 h-full text-artisan-navy hover:text-artisan-rani relative"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-artisan-rani text-white rounded-full text-[9px] font-black flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold leading-none">Bag</span>
        </button>
      </div>
    </nav>
  );
};
