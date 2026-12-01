import React from 'react';
import { PageBreadcrumbBar } from '../components/common/PageBreadcrumbBar';
import { CustomDesignStudio } from '../components/sections/CustomDesignStudio';

interface SubPageProps {
  onBack: () => void;
  onHome: () => void;
}

export const CustomizePage: React.FC<SubPageProps> = ({ onBack, onHome }) => {
  return (
    <div className="min-h-[70vh]">
      <PageBreadcrumbBar
        onBack={onBack}
        onHome={onHome}
        backLabel="Back"
        items={[{ label: 'Bespoke Custom Design Studio' }]}
      />
      <CustomDesignStudio />
    </div>
  );
};
