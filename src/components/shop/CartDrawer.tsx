import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Check } from 'lucide-react';
import { CartItem } from '../../types';
import { formatINR, generateCartCheckoutWhatsAppUrl } from '../../utils/whatsapp';
import { COUPONS } from '../../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (
    productId: string,
    size: string,
    quantity: number,
    style?: string,
    handrest?: string,
    pillowOption?: string
  ) => void;
  onRemoveItem: (
    productId: string,
    size: string,
    style?: string,
    handrest?: string,
    pillowOption?: string
  ) => void;
  onProceedToCheckout: () => void;
  appliedCoupon: string | null;
  onApplyCoupon: (code: string) => void;
  onRemoveCoupon: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon
}) => {
  if (!isOpen) return null;

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // Calculations using configured unitPrice
  const subtotal = items.reduce((acc, item) => acc + (item.unitPrice || item.product.price) * item.quantity, 0);
  const freeShippingThreshold = 999;
  const isFreeShipping = subtotal >= freeShippingThreshold || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : 99;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  // Discount calculation
  let discount = 0;
  if (appliedCoupon && COUPONS[appliedCoupon]) {
    const couponData = COUPONS[appliedCoupon];
    if (subtotal >= couponData.minOrder) {
      if (couponData.discountPercent) {
        discount = Math.round((subtotal * couponData.discountPercent) / 100);
      } else if (couponData.flatDiscount) {
        discount = couponData.flatDiscount;
      }
    }
  }

  const finalTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    if (!COUPONS[code]) {
      setCouponError('Invalid coupon code. Try FIRST10 or ARTISANLOVE');
      return;
    }

    const cData = COUPONS[code];
    if (subtotal < cData.minOrder) {
      setCouponError(`Min order value of ${formatINR(cData.minOrder)} required for this code`);
      return;
    }

    onApplyCoupon(code);
    setCouponInput('');
  };

  const handleWhatsAppCheckout = () => {
    const url = generateCartCheckoutWhatsAppUrl(items, subtotal, discount, finalTotal, appliedCoupon);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-artisan-sand flex items-center justify-between bg-artisan-cream">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-artisan-rani text-white flex items-center justify-center font-bold text-sm">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif font-black text-lg text-artisan-navy">Your Artisan Bag</h2>
              <p className="text-[11px] text-artisan-terracotta font-semibold">
                {items.length} unique handcrafted {items.length === 1 ? 'item' : 'items'}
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

        {/* Free Shipping Progress Bar */}
        <div className="bg-amber-50 px-4 py-2.5 border-b border-amber-200/60">
          {isFreeShipping ? (
            <p className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <span>🎉</span>
              <span>Congratulations! You qualify for <strong>FREE Express Shipping</strong></span>
            </p>
          ) : (
            <div>
              <p className="text-xs text-amber-900 font-semibold mb-1">
                Add <strong>{formatINR(amountNeededForFreeShipping)}</strong> more to unlock <strong>FREE Shipping</strong>!
              </p>
              <div className="w-full bg-amber-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-artisan-rani h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-artisan-sand flex items-center justify-center text-3xl mx-auto">
                🛍️
              </div>
              <h3 className="font-serif font-bold text-lg text-artisan-navy">Your bag is empty</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Explore our handcrafted sofa covers, bedsheets, cushions, table & fridge covers to bring dopamine into your home!
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-artisan-rani text-white px-6 py-2 rounded-full text-xs font-bold hover:bg-rose-700 transition"
              >
                Start Exploring
              </button>
            </div>
          ) : (
            items.map((item) => {
              const itemKey = `${item.product.id}-${item.selectedSize}-${item.selectedStyle || ''}-${item.selectedHandrest || ''}-${item.selectedPillowOption || ''}`;
              const unitPrice = item.unitPrice || item.product.price;

              return (
                <div
                  key={itemKey}
                  className="flex gap-3 p-3 bg-white rounded-2xl border border-artisan-sand shadow-2xs relative group"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-artisan-sand shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details with Sofa / Bedsheet options */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-artisan-navy line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-artisan-terracotta font-semibold mt-0.5">
                        Size: <strong>{item.selectedSize}</strong>
                      </p>

                      {/* Display Sofa Cover Style & Handrests */}
                      {item.selectedStyle && (
                        <p className="text-[10px] text-slate-600 font-medium">
                          Style: {item.selectedStyle}
                        </p>
                      )}
                      {item.selectedHandrest && (
                        <p className="text-[10px] text-slate-600 font-medium">
                          Handrest: {item.selectedHandrest}
                        </p>
                      )}
                      {item.selectedPillowOption && (
                        <p className="text-[10px] text-slate-600 font-medium">
                          Pillows: {item.selectedPillowOption}
                        </p>
                      )}

                      {item.customNote && (
                        <p className="text-[10px] text-slate-500 italic mt-0.5 line-clamp-1">
                          Note: "{item.customNote}"
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      {/* Quantity Modifier */}
                      <div className="flex items-center border border-artisan-sand rounded-lg bg-artisan-cream">
                        <button
                          onClick={() =>
                            onUpdateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.quantity - 1,
                              item.selectedStyle,
                              item.selectedHandrest,
                              item.selectedPillowOption
                            )
                          }
                          className="p-1 hover:text-artisan-rani transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-black text-artisan-navy">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.quantity + 1,
                              item.selectedStyle,
                              item.selectedHandrest,
                              item.selectedPillowOption
                            )
                          }
                          className="p-1 hover:text-artisan-rani transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="font-serif font-bold text-xs sm:text-sm text-artisan-navy">
                          {formatINR(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Remove Item */}
                  <button
                    onClick={() =>
                      onRemoveItem(
                        item.product.id,
                        item.selectedSize,
                        item.selectedStyle,
                        item.selectedHandrest,
                        item.selectedPillowOption
                      )
                    }
                    className="text-slate-400 hover:text-red-600 transition p-1"
                    title="Remove from bag"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer (Coupons, Order Summary & Checkout CTAs) */}
        {items.length > 0 && (
          <div className="p-4 border-t border-artisan-sand bg-artisan-cream/90 space-y-3">
            
            {/* Coupon Code Section */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-emerald-50 border border-emerald-300 text-emerald-800 px-3 py-2 rounded-xl text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Coupon <strong>{appliedCoupon}</strong> Applied (-{formatINR(discount)})</span>
                </span>
                <button
                  onClick={onRemoveCoupon}
                  className="text-emerald-900 hover:text-red-600 text-xs font-black ml-2"
                >
                  ✕
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-artisan-terracotta absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Coupon code (FIRST10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full bg-white pl-8 pr-2 py-1.5 rounded-xl text-xs uppercase font-mono font-semibold border border-artisan-sand focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-artisan-navy hover:bg-slate-800 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && (
              <p className="text-[10px] text-red-600 font-semibold">{couponError}</p>
            )}

            {/* Quick Available Coupon Chips */}
            {!appliedCoupon && (
              <div className="flex gap-2 overflow-x-auto pb-1 text-[10px]">
                <button
                  onClick={() => onApplyCoupon('FIRST10')}
                  className="bg-white border border-dashed border-artisan-rani text-artisan-rani px-2 py-0.5 rounded-md shrink-0 hover:bg-rose-50"
                >
                  ✨ FIRST10 (10% Off)
                </button>
                <button
                  onClick={() => onApplyCoupon('ARTISANLOVE')}
                  className="bg-white border border-dashed border-artisan-mango text-amber-800 px-2 py-0.5 rounded-md shrink-0 hover:bg-amber-50"
                >
                  🧵 ARTISANLOVE (₹300 Off)
                </button>
              </div>
            )}

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs pt-1 border-t border-artisan-sand/60">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Coupon Discount</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>{isFreeShipping ? <span className="text-emerald-700 font-bold">FREE</span> : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-artisan-navy font-serif font-black text-base pt-1 border-t border-artisan-sand">
                <span>Total Amount</span>
                <span>{formatINR(finalTotal)}</span>
              </div>
            </div>

            {/* Checkout Action Buttons */}
            <div className="space-y-2 pt-1">
              {/* Razorpay Online Checkout */}
              <button
                onClick={onProceedToCheckout}
                className="w-full flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white py-3 rounded-full font-bold text-sm shadow-md transition"
              >
                <span>Proceed to Checkout (Razorpay)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* WhatsApp Quick Checkout */}
              <button
                onClick={handleWhatsAppCheckout}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-sm transition"
              >
                <span>Order on WhatsApp (Instant Chat)</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
