export const INSTAGRAM_PROFILE_URL =
  'https://www.instagram.com/dcushioncover?jplx=MWkzc2V4cm8yeGc1eg%3D%3D';
export const INSTAGRAM_HANDLE = '@dcushioncover';

export interface InstagramReelItem {
  id: string;
  productId: string;
  title: string;
  caption: string;
  duration: string;
  views: string;
  craftBadge: string;
  /**
   * Optional: Add a direct MP4 path (e.g. '/reels/sofa-cover.mp4' placed in public/reels/)
   * to play the uploaded video directly inside the wall and modal.
   */
  videoSrc?: string;
  /**
   * Optional: Add a specific Instagram Reel permalink (e.g. 'https://www.instagram.com/reel/ABC123/')
   * to embed that exact reel directly.
   */
  instagramReelUrl?: string;
}

export const INSTAGRAM_REELS: InstagramReelItem[] = [
  {
    id: 'reel-sofa',
    productId: 'sofa-01',
    title: '60-Second Sofa Makeover ✨',
    caption: 'Watch how our 4-Seater Ruffle Sofa Slipcover transforms an everyday living room in seconds!',
    duration: '0:28',
    views: '18.4K',
    craftBadge: 'Sofa Cover Reel'
  },
  {
    id: 'reel-cushion',
    productId: 'cush-01',
    title: 'Hand-Rolled Pompom Magic 🧶',
    caption: 'Close-up of 16 oversized wool pompoms & raw mango embroidery stitched on pure slub cotton.',
    duration: '0:22',
    views: '24.1K',
    craftBadge: 'Cushion Cover Reel'
  },
  {
    id: 'reel-bedsheet',
    productId: 'bed-01',
    title: '65,000 Kantha Stitches 🪡',
    caption: 'Feather-soft Bengal Kantha mulmul bedsheet styling for breezy summer bedrooms.',
    duration: '0:34',
    views: '15.9K',
    craftBadge: 'Bedsheet Reel'
  },
  {
    id: 'reel-table',
    productId: 'tbl-01',
    title: 'Festive Dining Setup 🍽️',
    caption: 'Heavy duck-canvas 6-seater table cover with botanical embroidery & corner tassels that stay put.',
    duration: '0:19',
    views: '11.2K',
    craftBadge: 'Table Cover Reel'
  },
  {
    id: 'reel-fridge',
    productId: 'frd-01',
    title: '6-Pocket Fridge Organizer 🧊',
    caption: 'See how our viral quilted fridge top cover hides kitchen clutter while protecting your appliance.',
    duration: '0:25',
    views: '32.7K',
    craftBadge: 'Fridge Cover Reel'
  }
];
