import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/artisan';

export const CustomerReviews: React.FC = () => {
  return (
    <section className="py-16 bg-white border-b border-artisan-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-1 text-amber-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
            <span className="text-xs font-black text-artisan-navy ml-2">4.9 / 5 Overall Rating</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-artisan-navy">
            Loved in 12,500+ Homes Across Bharat
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            See how our customers style their spaces with handcrafted dopamine decor, cushions, bedsheets, and appliance covers.
          </p>
        </div>

        {/* 4 Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-artisan-cream p-5 rounded-3xl border border-artisan-sand shadow-2xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Rating & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">{review.date}</span>
                </div>

                {/* Review Title */}
                <h3 className="font-serif font-bold text-sm text-artisan-navy">
                  "{review.reviewTitle}"
                </h3>

                {/* Comment */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {review.comment}
                </p>

                {/* Product Purchased Tag */}
                <div className="pt-2">
                  <span className="inline-block bg-white text-artisan-terracotta border border-artisan-sand text-[10px] font-semibold px-2 py-0.5 rounded-md truncate max-w-full">
                    Item: {review.productName}
                  </span>
                </div>

              </div>

              {/* Author Info */}
              <div className="mt-4 pt-3 border-t border-artisan-sand/80 flex items-center gap-2.5">
                {review.userImage ? (
                  <img
                    src={review.userImage}
                    alt={review.author}
                    className="w-8 h-8 rounded-full object-cover border border-artisan-sand"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-artisan-rani text-white flex items-center justify-center font-bold text-xs">
                    {review.author[0]}
                  </div>
                )}
                <div className="truncate">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-bold text-artisan-navy truncate">{review.author}</p>
                    {review.verifiedBuyer && (
                      <CheckCircle className="w-3 h-3 text-emerald-600 fill-emerald-100" />
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400">{review.city}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
