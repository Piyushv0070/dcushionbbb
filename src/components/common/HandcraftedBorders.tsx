import React from 'react';

/**
 * Outer left & right handcrafted block-print + Kantha stitch borders framing the entire website.
 */
export const WebsiteEdgeBorders: React.FC = () => {
  return (
    <>
      {/* Left Handcrafted Block-Print Side Border */}
      <div
        aria-hidden="true"
        className="fixed inset-y-0 left-0 w-2.5 sm:w-4 md:w-5 z-40 pointer-events-none handcrafted-side-border border-r border-artisan-clay/35 shadow-[2px_0_10px_rgba(139,75,47,0.12)]"
      />

      {/* Right Handcrafted Block-Print Side Border */}
      <div
        aria-hidden="true"
        className="fixed inset-y-0 right-0 w-2.5 sm:w-4 md:w-5 z-40 pointer-events-none handcrafted-side-border border-l border-artisan-clay/35 shadow-[-2px_0_10px_rgba(139,75,47,0.12)]"
      />
    </>
  );
};

interface HandcraftedBorderStripProps {
  variant?: 'embroidery' | 'pompom';
  className?: string;
}

/**
 * Horizontal hand-embroidered ribbon or pompom lace trim border for top, bottom, and section edges.
 */
export const HandcraftedBorderStrip: React.FC<HandcraftedBorderStripProps> = ({
  variant = 'embroidery',
  className = ''
}) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full select-none ${
        variant === 'pompom' ? 'handcrafted-pompom-border' : 'handcrafted-horizontal-border'
      } ${className}`}
    />
  );
};
