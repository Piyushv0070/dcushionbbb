import React from 'react';
import { X, Trash2, ShoppingBag, Heart, MessageCircle } from 'lucide-react';
import { Product } from '../../types';
import { formatINR, generateSingleProductWhatsAppUrl } from '../../utils/whatsapp';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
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
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-artisan-sand flex items-center justify-between bg-artisan-cream">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-artisan-rani text-white flex items-center justify-center font-bold text-sm">
              <Heart className="w-4 h-4 fill-white" />
            </div>
            <div>
              <h2 className="font-serif font-black text-lg text-artisan-navy">Saved Creations</h2>
              <p className="text-[11px] text-artisan-terracotta font-semibold">
                {wishlistProducts.length} wishlist {wishlistProducts.length === 1 ? 'piece' : 'pieces'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-artisan-sand text-artisan-navy hover:bg-artisan-rani hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Wishlist Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-artisan-sand flex items-center justify-center text-3xl mx-auto">
                💖
              </div>
              <h3 className="font-serif font-bold text-lg text-artisan-navy">No saved items yet</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Tap the heart on any cushion cover, bedsheet, or table runner to save it here for later!
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-artisan-rani text-white px-6 py-2 rounded-full text-xs font-bold hover:bg-rose-700 transition"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            wishlistProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex gap-3 p-3 bg-white rounded-2xl border border-artisan-sand shadow-2xs relative"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-artisan-sand shrink-0">
                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-xs sm:text-sm text-artisan-navy line-clamp-1">
                      {prod.name}
                    </h4>
                    <p className="text-[11px] text-artisan-terracotta font-semibold">
                      {prod.craftTechnique.split('with')[0]}
                    </p>
                    <p className="font-serif font-black text-sm text-artisan-navy mt-1">
                      {formatINR(prod.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        onAddToCart(prod, prod.sizes[0], {
                          unitPrice: prod.price,
                          quantity: 1
                        });
                        onRemoveFromWishlist(prod.id);
                      }}
                      className="flex-1 flex items-center justify-center gap-1 bg-artisan-navy hover:bg-slate-800 text-white py-1.5 px-2 rounded-lg text-xs font-bold transition"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>

                    <a
                      href={generateSingleProductWhatsAppUrl(prod, prod.sizes[0])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white p-1.5 rounded-lg transition"
                      title="Order on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    </a>

                    <button
                      onClick={() => onRemoveFromWishlist(prod.id)}
                      className="text-slate-400 hover:text-red-600 p-1 transition"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-artisan-sand bg-artisan-cream">
          <button
            onClick={onClose}
            className="w-full bg-artisan-sand hover:bg-artisan-sand/80 text-artisan-navy py-2.5 rounded-full font-bold text-xs transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
