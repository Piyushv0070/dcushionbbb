import React, { useState, useEffect } from 'react';
import { AnnouncementBar, Navbar, Footer, MobileBottomNav } from './components/layout';
import {
  CraftMarquee,
  HandcraftedBorderStrip,
  SplashScreen,
  StitchDivider,
  WebsiteEdgeBorders,
  WhatsAppWidget
} from './components/common';
import {
  HeroSection,
  CategoriesGrid,
  CustomDesignStudio,
  CustomerReviews,
  InstagramVideoWall,
  FAQSection
} from './components/sections';
import {
  ProductCatalog,
  CartDrawer,
  WishlistModal,
  CheckoutModal
} from './components/shop';
import {
  ShopPage,
  ProductDetailPage,
  CustomizePage,
  ReelsPage,
  FaqPage
} from './pages';
import { useAppNavigation, buildUrl } from './hooks/useAppNavigation';
import { PRODUCTS, COUPONS } from './data/products';
import { Product, CartItem } from './types';

export const App: React.FC = () => {
  const {
    route,
    navigate,
    navigateToCategory,
    navigateToProduct,
    openOverlay,
    closeOverlay,
    goBack
  } = useAppNavigation();

  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>(route.query || '');

  // Keep searchQuery synced when user navigates back/forward across ?q=... URLs
  useEffect(() => {
    setSearchQuery(route.query);
  }, [route.query]);

  // Cart State (Initialized with 1 sample 4-Seater sofa cover)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('exc_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return [
      {
        product: PRODUCTS[0],
        selectedSize: '4 Seater',
        selectedStyle: 'Only Seat',
        selectedHandrest: 'Not Required',
        quantity: 1,
        unitPrice: 3199
      }
    ];
  });

  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('exc_wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return [PRODUCTS[0].id, PRODUCTS[2].id];
  });

  // Applied Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('FIRST10');

  useEffect(() => {
    localStorage.setItem('exc_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('exc_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // Cart Calculations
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
      }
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
    });
    openOverlay('cart');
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

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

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
      }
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
    });
    openOverlay('checkout');
  };

  const handleSearchSubmit = (q: string) => {
    navigate(buildUrl('/shop', { q }));
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    if (route.page === 'shop') {
      const basePath = route.category === 'all' ? '/shop' : `/shop/${route.category}`;
      navigate(basePath, { replace: true, scrollTop: false });
    }
  };

  const activeProduct =
    route.page === 'product'
      ? PRODUCTS.find((p) => p.id === route.productId) || PRODUCTS[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#1E242B] px-2.5 sm:px-4 md:px-5 pb-14 md:pb-0 relative">
      {/* Handcrafted Welcome Splash Screen */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      {/* Outer Left & Right Handcrafted Block-Print Website Borders */}
      <WebsiteEdgeBorders />

      {/* Top Hand-Embroidered Website Border */}
      <HandcraftedBorderStrip variant="embroidery" />

      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Navbar with Page & Category Navigation */}
      <Navbar
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlistIds.length}
        currentPage={route.page}
        activeCategory={route.category}
        onNavigateHome={() => navigate('/')}
        onSelectCategory={(cat) => navigateToCategory(cat)}
        onNavigateCustomize={() => navigate('/customize')}
        onNavigateReels={() => navigate('/reels')}
        onOpenCart={() => openOverlay('cart')}
        onOpenWishlist={() => openOverlay('wishlist')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        products={PRODUCTS}
        onSelectProduct={(p) => navigateToProduct(p.id)}
      />

      {/* Pompom Lace Border Under Navigation */}
      <HandcraftedBorderStrip variant="pompom" className="bg-[#FFF9F2]" />

      {/* 3. Active Page Content */}
      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection
              onSelectCategory={(cat) => navigateToCategory(cat)}
              onExploreClick={(cat) => navigateToCategory(cat || 'all')}
            />

            <CraftMarquee />

            <CategoriesGrid onSelectCategory={(cat) => navigateToCategory(cat)} />

            <StitchDivider label="Handcrafted Small-Batch Boutique" />

            <ProductCatalog
              products={PRODUCTS}
              activeCategory="all"
              onSelectCategory={(cat) => navigateToCategory(cat)}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => navigateToProduct(p.id)}
              onAddToCart={handleAddToCart}
              searchQuery={searchQuery}
              onClearSearch={handleClearSearch}
            />

            <CustomDesignStudio />

            <CustomerReviews />

            <InstagramVideoWall
              products={PRODUCTS}
              onQuickView={(p) => navigateToProduct(p.id)}
            />

            <FAQSection />
          </>
        )}

        {route.page === 'shop' && (
          <ShopPage
            products={PRODUCTS}
            activeCategory={route.category}
            onSelectCategory={(cat) => navigateToCategory(cat, searchQuery)}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={(p) => navigateToProduct(p.id)}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
            onClearSearch={handleClearSearch}
            onBack={goBack}
            onHome={() => navigate('/')}
          />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={PRODUCTS}
            onBack={goBack}
            onHome={() => navigate('/')}
            onNavigateCategory={(cat) => navigateToCategory(cat)}
            onNavigateProduct={(id) => navigateToProduct(id)}
            isWishlisted={wishlistIds.includes(activeProduct.id)}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onInstantBuy={handleInstantBuy}
          />
        )}

        {route.page === 'customize' && (
          <CustomizePage onBack={goBack} onHome={() => navigate('/')} />
        )}

        {route.page === 'reels' && (
          <ReelsPage
            products={PRODUCTS}
            onSelectProduct={(p) => navigateToProduct(p.id)}
            onBack={goBack}
            onHome={() => navigate('/')}
          />
        )}

        {route.page === 'faq' && (
          <FaqPage onBack={goBack} onHome={() => navigate('/')} />
        )}
      </main>

      {/* Hand-Embroidered Border Above Footer */}
      <HandcraftedBorderStrip variant="embroidery" />

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => navigateToCategory(cat)}
        onNavigateCustomize={() => navigate('/customize')}
        onNavigateReels={() => navigate('/reels')}
        onNavigateFaq={() => navigate('/faq')}
      />

      {/* Bottom Hand-Embroidered Website Edge Border */}
      <HandcraftedBorderStrip variant="pompom" className="bg-[#231915]" />

      {/* Floating Interactive WhatsApp Widget */}
      <WhatsAppWidget />

      {/* Mobile Sticky Bottom Navigation Bar */}
      <MobileBottomNav
        currentPage={route.page}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onNavigateHome={() => navigate('/')}
        onNavigateShop={() => navigateToCategory('all')}
        onNavigateCustomize={() => navigate('/customize')}
        onNavigateReels={() => navigate('/reels')}
        onOpenCart={() => openOverlay('cart')}
      />

      {/* Cart Drawer (Browser Back Button closes drawer) */}
      <CartDrawer
        isOpen={route.overlay === 'cart'}
        onClose={closeOverlay}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => openOverlay('checkout')}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={(code) => setAppliedCoupon(code)}
        onRemoveCoupon={() => setAppliedCoupon(null)}
      />

      {/* Wishlist Modal (Browser Back Button closes modal) */}
      <WishlistModal
        isOpen={route.overlay === 'wishlist'}
        onClose={closeOverlay}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={(id) => setWishlistIds((prev) => prev.filter((pId) => pId !== id))}
        onAddToCart={(p, s) => handleAddToCart(p, s)}
      />

      {/* Razorpay & WhatsApp Checkout Modal (Browser Back Button closes modal) */}
      <CheckoutModal
        isOpen={route.overlay === 'checkout'}
        onClose={closeOverlay}
        items={cartItems}
        subtotal={subtotal}
        discount={discount}
        total={finalTotal}
        appliedCoupon={appliedCoupon}
        onOrderSuccess={() => {
          /* retained on confirmation view */
        }}
      />
    </div>
  );
};
