import React from 'react';
import { CategoryType, Product } from '../types';
import { PageBreadcrumbBar } from '../components/common/PageBreadcrumbBar';
import { ProductCatalog } from '../components/shop/ProductCatalog';

interface ShopPageProps {
  products: Product[];
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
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
  searchQuery: string;
  onClearSearch: () => void;
  onBack: () => void;
  onHome: () => void;
}

const CATEGORY_TITLES: Record<CategoryType, string> = {
  all: 'All Creations',
  'sofa-cover': 'Sofa Covers & Slipcovers',
  bedsheet: 'Handcrafted Bedsheets',
  cushion: 'Cushion Covers',
  'table-cover': 'Table Covers & Runners',
  'fridge-cover': 'Fridge & Appliance Covers'
};

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  searchQuery,
  onClearSearch,
  onBack,
  onHome
}) => {
  const breadcrumbItems = [
    { label: 'Shop', onClick: () => onSelectCategory('all') },
    ...(activeCategory !== 'all' ? [{ label: CATEGORY_TITLES[activeCategory] }] : [])
  ];

  return (
    <div className="min-h-[70vh]">
      <PageBreadcrumbBar
        onBack={onBack}
        onHome={onHome}
        backLabel="Back"
        items={breadcrumbItems}
      />
      <ProductCatalog
        products={products}
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        onQuickView={onSelectProduct}
        onAddToCart={onAddToCart}
        searchQuery={searchQuery}
        onClearSearch={onClearSearch}
      />
    </div>
  );
};
