import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../../utils/whatsapp';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'How do I place an order via WhatsApp?',
    answer: 'Simply click any "Order on WhatsApp" button on the product or in your shopping bag. It opens a chat with our official team with the product title, selected size, and address pre-filled! You can also share your own dimensions or photos of your sofa/bed for styling suggestions.'
  },
  {
    question: 'How does payment work with Razorpay vs WhatsApp COD?',
    answer: 'We support all major payment modes via Razorpay 256-bit secure gateway: UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, and NetBanking. Alternatively, you can select WhatsApp Direct/COD where you can confirm order details with our support team directly.'
  },
  {
    question: 'Are the cushion covers and bedsheets machine washable?',
    answer: 'Yes! All our cushion covers and bedsheets are made with 100% pre-washed pure cotton. For cushion covers with large wool pompoms or mirror work, we recommend gentle hand wash in cold water or mild cycle in a laundry mesh bag to keep the trims fluffy and mirrors gleaming.'
  },
  {
    question: 'Can I order custom sizes for bedsheets or odd-sized cushions?',
    answer: 'Absolutely! Since our pieces are hand-stitched by craftswomen, we happily customize dimensions. Ping us on WhatsApp (+91 9956394143) with your mattress height (e.g. 8-inch, 10-inch) or cushion dimensions (e.g. 14x20 lumbar or 24x24 floor cushions).'
  },
  {
    question: 'How long does dispatch and delivery take?',
    answer: 'Ready-to-ship catalog items are dispatched within 24–48 hours via Blue Dart, Delhivery, or Express Air. Standard delivery takes 3–5 working days across India. Custom embroidered monogram orders take 5–7 working days.'
  },
  {
    question: 'Do you accept bulk gifting or wedding trousseau orders?',
    answer: 'Yes, we curate custom artisan wedding trousseau sets, corporate hampers, and festive Diwali gift bundles with bespoke hand-embroidered initials. Contact us on WhatsApp for bulk pricing.'
  }
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-[#FFF9F2] border-b border-artisan-sand">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 bg-artisan-sand text-artisan-navy px-3 py-1 rounded-full text-xs font-bold mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-artisan-terracotta" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-artisan-navy">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Everything you need to know about our handcrafted fabrics, sizing, and payment methods.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`artisan-card rounded-2xl overflow-hidden transition ${
                  isOpen ? 'ring-1 ring-artisan-terracotta/40' : ''
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-artisan-sand/30 transition"
                >
                  <span className="font-serif font-bold text-sm sm:text-base text-artisan-navy">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-artisan-terracotta transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-artisan-rani' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-artisan-sand/40 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Still Need Help Pill */}
        <div className="mt-8 text-center bg-white p-4 rounded-2xl border border-artisan-sand flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left">
            <p className="text-xs font-bold text-artisan-navy">Still have a question about fabrics or custom sizes?</p>
            <p className="text-[11px] text-slate-500">Our customer care is active 7 days a week on WhatsApp.</p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent('Hello! I have a question about Embroide X Cushion products.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-xs font-bold transition shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
