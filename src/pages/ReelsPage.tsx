import React from 'react';
import { Product } from '../types';
import { PageBreadcrumbBar } from '../components/common/PageBreadcrumbBar';
import { InstagramVideoWall } from '../components/sections/InstagramVideoWall';

interface ReelsPageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onBack: () => void;
  onHome: () => void;
}

export const ReelsPage: React.FC<ReelsPageProps> = ({
  products,
  onSelectProduct,
  onBack,
  onHome
}) => {
  return (
    <div className="min-h-[70vh]">
      <PageBreadcrumbBar
        onBack={onBack}
        onHome={onHome}
        backLabel="Back"
        items={[{ label: 'Join Us on Instagram (@dcushioncover)' }]}
      />
      <InstagramVideoWall products={products} onQuickView={onSelectProduct} />
    </div>
  );
};
