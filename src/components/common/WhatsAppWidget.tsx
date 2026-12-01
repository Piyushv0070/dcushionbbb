import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../../utils/whatsapp';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickQuestions = [
    'Can I get custom cushion dimensions?',
    'I want to order a King Bedsheet set',
    'Do you have Fridge Top covers in pink?',
    'What are the payment options available?'
  ];

  const handleSend = (textToSend?: string) => {
    const message = textToSend || customMsg || 'Hello Embroide X Cushion team! I would like to know more about your collection.';
    const url = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setCustomMsg('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-16 md:bottom-6 right-4 sm:right-8 z-40">
      
      {/* Floating Chat Popup Card */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-xs sm:w-88 sm:max-w-sm bg-white rounded-3xl shadow-2xl border border-artisan-sand overflow-hidden animate-fadeIn">
          
          {/* Card Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg">
                  🧵
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute bottom-0 right-0 border-2 border-emerald-700"></span>
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm">Embroide X Cushion</h4>
                <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                  <span>● Online</span>
                  <span>• Typically replies in 5 min</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Bubble Message */}
          <div className="p-4 bg-emerald-50/40 space-y-3 text-xs">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-emerald-100 text-slate-700 shadow-2xs leading-relaxed">
              <p className="font-semibold text-artisan-navy mb-1">Namaste! 🙏</p>
              <p>Welcome to our handcrafted boutique. How can we help you add warmth and dopamine decor to your home today?</p>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Quick questions:</p>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="w-full text-left bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 p-2 rounded-xl border border-artisan-sand text-[11px] font-medium transition flex items-center justify-between"
                >
                  <span className="truncate">{q}</span>
                  <span className="text-emerald-600 font-bold ml-1">→</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-artisan-sand flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              className="flex-1 bg-artisan-cream border border-artisan-sand rounded-full px-3 py-1.5 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              onClick={() => handleSend()}
              className="w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
        
        {/* Pulsing Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400/30 animate-ping -z-10 pointer-events-none"></span>

        {/* Unread Indicator Badge */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-artisan-rani text-white text-[10px] font-black flex items-center justify-center border-2 border-white shadow-xs">
            1
          </span>
        )}
      </button>

    </div>
  );
};
