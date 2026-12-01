import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Instagram,
  Play,
  Eye,
  ShoppingBag,
  ExternalLink,
  X,
  Volume2,
  VolumeX,
  Pause
} from 'lucide-react';
import { Product } from '../../types';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_PROFILE_URL,
  INSTAGRAM_REELS,
  InstagramReelItem
} from '../../data/instagramReels';
import { formatINR } from '../../utils/whatsapp';

interface InstagramVideoWallProps {
  products: Product[];
  onQuickView: (product: Product) => void;
}

const getInstagramEmbedUrl = (url?: string): string | null => {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/i);
  if (!match) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
};

export const InstagramVideoWall: React.FC<InstagramVideoWallProps> = ({
  products,
  onQuickView
}) => {
  const [activeReel, setActiveReel] = useState<{
    reel: InstagramReelItem;
    product: Product;
  } | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(true);

  const reelCards = INSTAGRAM_REELS.map((reel) => {
    const product = products.find((p) => p.id === reel.productId) || products[0];
    return { reel, product };
  });

  const activeEmbedUrl = activeReel ? getInstagramEmbedUrl(activeReel.reel.instagramReelUrl) : null;

  return (
    <section
      id="instagram-wall"
      className="py-16 bg-gradient-to-b from-white via-[#FFF9F2] to-[#FFF4E8] border-b border-artisan-sand relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4]/10 via-[#FD1D1D]/10 to-[#FCAF45]/15 border border-pink-200 px-3.5 py-1 rounded-full text-xs font-bold text-artisan-rani mb-3">
            <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
            <span>{INSTAGRAM_HANDLE} • Product Reels & Styling</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-artisan-navy">
            Join Us on{' '}
            <span className="bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] bg-clip-text text-transparent font-display italic">
              Instagram
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Watch real product reels, stitching close-ups, and room makeovers from our Instagram wall — tap any video to watch or shop the featured handcrafted piece.
          </p>
        </div>

        {/* Wall of Product-Linked Instagram Videos (Vertical 9:16 Reels Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {reelCards.map(({ reel, product }, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="group rounded-3xl bg-white border border-artisan-sand p-2.5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              {/* Video / Reel Poster Frame */}
              <div
                onClick={() => {
                  setIsPreviewPlaying(true);
                  setActiveReel({ reel, product });
                }}
                className="relative aspect-[9/14] rounded-2xl overflow-hidden bg-artisan-navy cursor-pointer"
              >
                {reel.videoSrc ? (
                  <video
                    src={reel.videoSrc}
                    poster={product.images[0]}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <img
                    src={product.images[0]}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                )}

                {/* Dark Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30"></div>

                {/* Top Badge + Views */}
                <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1">
                  <span className="bg-black/55 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-white/15 truncate">
                    {reel.craftBadge}
                  </span>
                  <span className="bg-black/55 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                    <Eye className="w-2.5 h-2.5" />
                    <span>{reel.views}</span>
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 group-hover:bg-white text-artisan-rani flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-artisan-rani ml-0.5" />
                  </div>
                </div>

                {/* Bottom Reel Title & Duration */}
                <div className="absolute bottom-2.5 inset-x-2.5 text-white space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/80 font-semibold">
                    <span className="flex items-center gap-1">
                      <Instagram className="w-3 h-3 text-pink-300" />
                      <span>Reel</span>
                    </span>
                    <span className="bg-black/50 px-1.5 py-0.5 rounded text-[9px] font-mono">
                      {reel.duration}
                    </span>
                  </div>
                  <p className="font-serif font-bold text-xs leading-snug line-clamp-2">
                    {reel.title}
                  </p>
                </div>
              </div>

              {/* Linked Product Tag Under Each Video */}
              <button
                type="button"
                onClick={() => onQuickView(product)}
                className="mt-2.5 w-full text-left bg-artisan-cream hover:bg-artisan-sand/70 border border-artisan-sand rounded-2xl p-2 flex items-center gap-2 transition group/prod"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-9 h-9 rounded-xl object-cover shrink-0 border border-white shadow-2xs"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-artisan-navy truncate group-hover/prod:text-artisan-rani transition-colors">
                    {product.name}
                  </p>
                  <p className="text-[10px] font-black text-artisan-terracotta">
                    {formatINR(product.price)} • Tap to shop
                  </p>
                </div>
                <ShoppingBag className="w-3.5 h-3.5 text-artisan-rani shrink-0" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Instagram Join Link Below the Video Wall */}
        <div className="mt-10 text-center space-y-3">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white p-3 sm:px-6 sm:py-3.5 rounded-3xl sm:rounded-full border border-artisan-sand shadow-md">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-artisan-navy">
              <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#833AB4] via-[#E1306C] to-[#FCAF45] text-white flex items-center justify-center shrink-0">
                <Instagram className="w-4 h-4" />
              </span>
              <span>See daily drops, behind-the-stitches reels & new arrivals</span>
            </div>

            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:opacity-95 text-white px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all transform hover:scale-[1.02] whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" />
              <span>Join Us on Instagram ({INSTAGRAM_HANDLE})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-[11px] text-slate-500">
            Follow{' '}
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-artisan-rani hover:underline"
            >
              {INSTAGRAM_HANDLE}
            </a>{' '}
            for live video walkthroughs of cushions, bedsheets, sofa covers, table covers & fridge covers.
          </p>
        </div>
      </div>

      {/* Interactive Reel Viewer Modal */}
      {activeReel && (
        <div
          onClick={() => setActiveReel(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-y-auto md:overflow-hidden shadow-2xl border border-artisan-sand grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            {/* Left Video / Reel Player */}
            <div className="md:col-span-6 bg-black relative flex items-center justify-center min-h-[280px] sm:min-h-[360px] md:min-h-[480px]">
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="md:hidden absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 text-artisan-navy flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>

              {activeReel.reel.videoSrc ? (
                <video
                  src={activeReel.reel.videoSrc}
                  poster={activeReel.product.images[0]}
                  controls
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full max-h-[540px] object-cover"
                />
              ) : activeEmbedUrl ? (
                <iframe
                  src={activeEmbedUrl}
                  title={activeReel.reel.title}
                  className="w-full h-[480px] border-0"
                  allowFullScreen
                />
              ) : (
                <div className="relative w-full h-full min-h-[380px] overflow-hidden">
                  <img
                    src={activeReel.product.images[0]}
                    alt={activeReel.reel.title}
                    className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-in-out ${
                      isPreviewPlaying ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40"></div>

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-pink-400" />
                      <span>{INSTAGRAM_HANDLE}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition"
                      title={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setIsPreviewPlaying(!isPreviewPlaying)}
                      className="w-14 h-14 rounded-full bg-white/90 text-artisan-rani flex items-center justify-center shadow-xl hover:scale-105 transition"
                    >
                      {isPreviewPlaying ? (
                        <Pause className="w-6 h-6 fill-artisan-rani" />
                      ) : (
                        <Play className="w-6 h-6 fill-artisan-rani ml-0.5" />
                      )}
                    </button>
                  </div>

                  <div className="absolute bottom-4 inset-x-4 text-white space-y-2">
                    <p className="font-serif font-bold text-base">{activeReel.reel.title}</p>
                    <a
                      href={activeReel.reel.instagramReelUrl || INSTAGRAM_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white px-3 py-1.5 rounded-full text-xs font-bold border border-white/30 transition"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>Watch Full Reel on Instagram</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Right Product Details Column */}
            <div className="md:col-span-6 p-6 flex flex-col justify-between space-y-4 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-artisan-rani bg-rose-50 px-2.5 py-0.5 rounded-full">
                      {activeReel.reel.craftBadge}
                    </span>
                    <h3 className="font-serif font-black text-xl text-artisan-navy mt-1.5">
                      {activeReel.reel.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveReel(null)}
                    className="hidden md:flex w-8 h-8 rounded-full bg-artisan-sand text-artisan-navy hover:bg-artisan-rani hover:text-white items-center justify-center transition shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeReel.reel.caption}
                </p>

                {/* Featured Product Box */}
                <div className="bg-artisan-cream rounded-2xl p-4 border border-artisan-sand space-y-3">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-artisan-terracotta">
                    Featured Product in This Reel
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={activeReel.product.images[0]}
                      alt={activeReel.product.name}
                      className="w-16 h-16 rounded-xl object-cover border border-white shadow-xs shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-serif font-bold text-sm text-artisan-navy line-clamp-2">
                        {activeReel.product.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {activeReel.product.craftTechnique}
                      </p>
                      <p className="font-serif font-black text-base text-artisan-rani mt-1">
                        {formatINR(activeReel.product.price)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-artisan-sand/60">
                <button
                  type="button"
                  onClick={() => {
                    const prod = activeReel.product;
                    setActiveReel(null);
                    onQuickView(prod);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-artisan-rani hover:bg-rose-700 text-white py-3 px-5 rounded-full font-bold text-xs sm:text-sm shadow-md transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop & Customize This Product</span>
                </button>

                <a
                  href={activeReel.reel.instagramReelUrl || INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white py-2.5 px-5 rounded-full font-bold text-xs shadow-sm hover:opacity-95 transition"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Open {INSTAGRAM_HANDLE} on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
