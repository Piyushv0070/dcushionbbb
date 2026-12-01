import React, { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CraftMarquee } from './components/CraftMarquee';
import { StitchDivider } from './components/StitchDivider';
import { CategoriesGrid } from './components/CategoriesGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomDesignStudio } from './components/CustomDesignStudio';
import { CustomerReviews } from './components/CustomerReviews';
import { InstagramVideoWall } from './components/InstagramVideoWall';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickView } from './components/ProductQuickView';
import { WishlistModal } from './components/WishlistModal';
import { CheckoutModal } from './components/CheckoutModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { PRODUCTS, COUPONS } from './data/products';
import { CategoryType, Product, CartItem } from './types';

export const App: React.FC = () => {
  // Category & Filters
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State (Initialized with 1 sample 4-Seater sofa cover)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('exc_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    // Default sample item matching the user screenshot
    return [
      {
        product: PRODUCTS[0], // Kachcha Aam Signature Ruffle Sofa Slipcover
        selectedSize: '4 Seater',
        selectedStyle: 'Only Seat',
        selectedHandrest: 'Not Required',
        quantity: 1,
        unitPrice: 3199 // Exactly 3,199.00 as in the sample!
      }
    ];
  });

  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('exc_wishlist');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [PRODUCTS[0].id, PRODUCTS[2].id];
  });

  // Applied Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('FIRST10');

  // Modals / Drawers State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('exc_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('exc_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // Cart Calculations with unitPrice
  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.unitPrice || item.product.price) * item.quantity,
    0
  );
  const isFreeShipping = subtotal >= 999 || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : 99;

  let discount = 0;
  if (appliedCoupon && COUPONS[appliedCoupon]) {
    const cData = COUPONS[appliedCoupon];
    if (subtotal >= cData.minOrder) {
      if (cData.discountPercent) {
        discount = Math.round((subtotal * cData.discountPercent) / 100);
      } else if (cData.flatDiscount) {
        discount = cData.flatDiscount;
      }
    }
  }

  const finalTotal = Math.max(0, subtotal - discount + shippingFee);

  // Cart Handlers supporting Sofa & Bedsheet configurations
  const handleAddToCart = (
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
  ) => {
    const unitPrice = config?.unitPrice || product.price;
    const quantityToAdd = config?.quantity || 1;

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedStyle === config?.style &&
          item.selectedHandrest === config?.handrest &&
          item.selectedPillowOption === config?.pillowOption
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantityToAdd;
        if (config?.customNote) next[existingIdx].customNote = config.customNote;
        return next;
      } else {
        return [
          ...prev,
          {
            product,
            selectedSize: size,
            selectedStyle: config?.style,
            selectedHandrest: config?.handrest,
            selectedPillowOption: config?.pillowOption,
            customNote: config?.customNote,
            quantity: quantityToAdd,
            unitPrice
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    size: string,
    qty: number,
    style?: string,
    handrest?: string,
    pillowOption?: string
  ) => {
    if (qty <= 0) {
      handleRemoveItem(productId, size, style, handrest, pillowOption);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedStyle === style &&
        item.selectedHandrest === handrest &&
        item.selectedPillowOption === pillowOption
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const handleRemoveItem = (
    productId: string,
    size: string,
    style?: string,
    handrest?: string,
    pillowOption?: string
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedStyle === style &&
            item.selectedHandrest === handrest &&
            item.selectedPillowOption === pillowOption
          )
      )
    );
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  // Instant Buy Now
  const handleInstantBuy = (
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
  ) => {
    handleAddToCart(product, size, config);
    if (quickViewProduct) setQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (orderId: string) => {
    // Retain order confirmation
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#1E242B]">
      
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Navbar with Sofa Cover & Bedsheet Navigation */}
      <Navbar
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlistIds.length}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim().length > 0 && activeCategory !== 'all') {
            setActiveCategory('all');
          }
        }}
        products={PRODUCTS}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      {/* 3. Hero Section with Sofa Cover & Bedsheet showcases */}
      <main className="flex-1">
        <HeroSection
          onSelectCategory={setActiveCategory}
          onExploreClick={scrollToCatalog}
        />

        {/* Woven Craft Heritage Marquee */}
        <CraftMarquee />

        {/* 4. Category Grid (5 Main Categories) */}
        <CategoriesGrid onSelectCategory={setActiveCategory} />

        <StitchDivider label="Handcrafted Small-Batch Boutique" />

        {/* 5. Product Catalog & Filter Boutique */}
        <ProductCatalog
          products={PRODUCTS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
        />

        {/* 6. Bespoke Custom Design & Requirements Studio */}
        <CustomDesignStudio />

        {/* 7. Customer Reviews & Dopamine Decor Photos */}
        <CustomerReviews />

        {/* 8. Join Us on Instagram — Product Video Wall */}
        <InstagramVideoWall
          products={PRODUCTS}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* 9. FAQs */}
        <FAQSection />
      </main>

      {/* 10. Footer */}
      <Footer onSelectCategory={setActiveCategory} />

      {/* Floating Interactive WhatsApp Widget */}
      <WhatsAppWidget />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={(code) => setAppliedCoupon(code)}
        onRemoveCoupon={() => setAppliedCoupon(null)}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={(id) => setWishlistIds((prev) => prev.filter((pId) => pId !== id))}
        onAddToCart={(p, s) => handleAddToCart(p, s)}
      />

      {/* Product Quick View Modal with exact kachchaaam.com options selector */}
      <ProductQuickView
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onInstantBuy={handleInstantBuy}
      />

      {/* Razorpay & WhatsApp Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        discount={discount}
        total={finalTotal}
        appliedCoupon={appliedCoupon}
        onOrderSuccess={handleOrderSuccess}
      />

    </div>
  );
};
