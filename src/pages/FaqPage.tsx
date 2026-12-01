import React from 'react';
import { PageBreadcrumbBar } from '../components/common/PageBreadcrumbBar';
import { FAQSection } from '../components/sections/FAQSection';

interface FaqPageProps {
  onBack: () => void;
  onHome: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onBack, onHome }) => {
  return (
    <div className="min-h-[70vh]">
      <PageBreadcrumbBar
        onBack={onBack}
        onHome={onHome}
        backLabel="Back"
        items={[{ label: 'Fabric Care & FAQs' }]}
      />
      <FAQSection />
    </div>
  );
};
