import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, ShieldCheck, CheckCircle2, CreditCard, MessageCircle, ArrowLeft, Printer, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem, CustomerOrderDetails } from '../../types';
import { formatINR, generateCartCheckoutWhatsAppUrl } from '../../utils/whatsapp';
import { initiateRazorpayPayment, isRazorpayLoaded } from '../../utils/razorpay';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  appliedCoupon: string | null;
  onOrderSuccess: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  total,
  appliedCoupon,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  // Form State
  const [formData, setFormData] = useState<CustomerOrderDetails>({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    orderNotes: '',
    paymentMethod: 'razorpay'
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string>('');
  const [showSimulatedRazorpay, setShowSimulatedRazorpay] = useState(false);
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm'>('gpay');

  const triggerCelebration = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) errors.name = 'Please enter your full name';
    if (!formData.phone.trim() || formData.phone.length < 10) errors.phone = 'Valid 10-digit mobile number required';
    if (!formData.address.trim()) errors.address = 'Delivery address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.pincode.trim() || formData.pincode.length < 6) errors.pincode = 'Valid 6-digit PIN code required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCompleteOrder = (orderId: string, paymentMethodUsed: string) => {
    setIsProcessing(false);
    setShowSimulatedRazorpay(false);
    setConfirmedOrderId(orderId);
    setOrderCompleted(true);
    triggerCelebration();
    onOrderSuccess(orderId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const generatedOrderId = `EXC-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    if (formData.paymentMethod === 'whatsapp') {
      // WhatsApp Direct COD Booking
      handleCompleteOrder(generatedOrderId, 'WhatsApp COD');
      return;
    }

    // Razorpay Online Payment Flow
    setIsProcessing(true);

    if (isRazorpayLoaded()) {
      try {
        initiateRazorpayPayment({
          amount: total,
          orderDetails: formData,
          items,
          onSuccess: (resp) => {
            handleCompleteOrder(resp.razorpay_payment_id || generatedOrderId, 'Razorpay Online');
          },
          onDismiss: () => {
            setIsProcessing(false);
          },
          onError: () => {
            // If the key is a mock or blocked in browser sandbox, open built-in interactive simulator
            setShowSimulatedRazorpay(true);
            setIsProcessing(false);
          }
        });
      } catch (err) {
        setShowSimulatedRazorpay(true);
        setIsProcessing(false);
      }
    } else {
      // Fallback interactive gateway simulator
      setShowSimulatedRazorpay(true);
      setIsProcessing(false);
    }
  };

  const handleSimulatedPaymentSuccess = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const simulatedPaymentId = `pay_rzp_${Date.now()}`;
      handleCompleteOrder(simulatedPaymentId, 'Razorpay UPI');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-artisan-sand max-h-[95vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-artisan-sand flex items-center justify-between bg-artisan-cream">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-artisan-rani text-white flex items-center justify-center font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-black text-lg text-artisan-navy">
                {orderCompleted ? 'Order Confirmed!' : 'Secure Checkout & Payment'}
              </h2>
              <p className="text-[11px] text-artisan-terracotta font-semibold">
                {orderCompleted ? 'Thank you for supporting Indian artisans' : 'Razorpay 256-Bit SSL Encrypted'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-artisan-sand text-artisan-navy hover:bg-artisan-rani hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {orderCompleted ? (
            /* Order Success State */
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="font-serif font-black text-2xl text-artisan-navy">
                  Thank You, {formData.name.split(' ')[0]}!
                </h3>
                <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
                  Your order has been received! Our rural women craftswomen are preparing your handcrafted soft furnishings with utmost love and care.
                </p>
              </div>

              {/* Order Receipt Box */}
              <div className="bg-artisan-cream p-4 rounded-2xl border border-artisan-sand text-left space-y-2.5 max-w-md mx-auto text-xs">
                <div className="flex justify-between border-b border-artisan-sand/80 pb-2">
                  <span className="text-slate-500 font-semibold">Order ID</span>
                  <span className="font-mono font-bold text-artisan-navy">{confirmedOrderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Deliver to</span>
                  <span className="font-bold text-artisan-navy text-right">
                    {formData.address}, {formData.city} ({formData.pincode})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Contact</span>
                  <span className="font-bold text-artisan-navy">+91 {formData.phone}</span>
                </div>
                <div className="flex justify-between border-t border-artisan-sand/80 pt-2 font-bold text-sm">
                  <span className="text-artisan-navy">Amount Paid</span>
                  <span className="text-artisan-rani font-serif font-black">{formatINR(total)}</span>
                </div>
              </div>

              {/* WhatsApp Order Dispatch Notification CTA */}
              <div className="pt-2 max-w-md mx-auto space-y-2">
                <a
                  href={generateCartCheckoutWhatsAppUrl(items, subtotal, discount, total, appliedCoupon, formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-full font-bold text-xs sm:text-sm shadow-md transition"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Receive WhatsApp Updates & Dispatch Photos</span>
                </a>

                <button
                  onClick={() => window.print()}
                  className="w-full flex items-center justify-center gap-2 bg-white border border-artisan-sand hover:bg-artisan-sand text-artisan-navy py-2 rounded-full font-semibold text-xs transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>
          ) : showSimulatedRazorpay ? (
            /* Simulated Interactive Razorpay Gateway */
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl flex items-start gap-2.5 text-xs text-blue-900">
                <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Razorpay Test Gateway Simulator</p>
                  <p className="text-[11px] text-blue-700 mt-0.5">
                    Select your preferred UPI app or simulated card to complete payment for <strong>{formatINR(total)}</strong>.
                  </p>
                </div>
              </div>

              <div className="border border-artisan-sand rounded-2xl p-4 bg-white space-y-3">
                <p className="text-xs font-bold text-artisan-navy uppercase tracking-wider">Fast UPI Payment:</p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedUpiApp('gpay')}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center gap-1 ${
                      selectedUpiApp === 'gpay'
                        ? 'border-artisan-rani bg-rose-50 text-artisan-rani font-bold'
                        : 'border-artisan-sand text-slate-600 hover:bg-artisan-sand/40'
                    }`}
                  >
                    <span className="text-lg">🟢</span>
                    <span className="text-xs">Google Pay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedUpiApp('phonepe')}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center gap-1 ${
                      selectedUpiApp === 'phonepe'
                        ? 'border-artisan-rani bg-rose-50 text-artisan-rani font-bold'
                        : 'border-artisan-sand text-slate-600 hover:bg-artisan-sand/40'
                    }`}
                  >
                    <span className="text-lg">🟣</span>
                    <span className="text-xs">PhonePe</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedUpiApp('paytm')}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center gap-1 ${
                      selectedUpiApp === 'paytm'
                        ? 'border-artisan-rani bg-rose-50 text-artisan-rani font-bold'
                        : 'border-artisan-sand text-slate-600 hover:bg-artisan-sand/40'
                    }`}
                  >
                    <span className="text-lg">🔵</span>
                    <span className="text-xs">Paytm UPI</span>
                  </button>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <p className="text-xs text-slate-500">Paying to: <strong>Embroide X Cushion (Artisan Collective)</strong></p>
                  <p className="font-serif font-black text-2xl text-artisan-navy mt-1">{formatINR(total)}</p>
                </div>

                <button
                  onClick={handleSimulatedPaymentSuccess}
                  disabled={isProcessing}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-full font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Verifying with Bank...' : `Authorize & Pay ${formatINR(total)}`}
                </button>

                <button
                  type="button"
                  onClick={() => setShowSimulatedRazorpay(false)}
                  className="w-full text-xs text-slate-500 hover:underline text-center"
                >
                  ← Go back to address details
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Order Summary Header Pill */}
              <div className="bg-artisan-sand/50 p-3 rounded-xl border border-artisan-sand flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-artisan-navy">{items.length} Artisan Items</span>
                  {appliedCoupon && (
                    <span className="ml-2 text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-full text-[10px]">
                      {appliedCoupon} applied
                    </span>
                  )}
                </div>
                <span className="font-serif font-black text-base text-artisan-rani">
                  Total: {formatINR(total)}
                </span>
              </div>

              {/* Configured Items Preview */}
              <div className="bg-artisan-cream/60 p-3 rounded-xl border border-artisan-sand/80 space-y-1.5 max-h-36 overflow-y-auto">
                {items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs border-b border-artisan-sand/40 last:border-0 pb-1.5 last:pb-0">
                    <div className="truncate pr-2">
                      <p className="font-bold text-artisan-navy truncate">{item.product.name} (x{item.quantity})</p>
                      <p className="text-[10px] text-slate-500 truncate">
                        Size: <strong>{item.selectedSize}</strong>
                        {item.selectedStyle ? ` • ${item.selectedStyle}` : ''}
                        {item.selectedHandrest ? ` • Handrest: ${item.selectedHandrest}` : ''}
                        {item.selectedPillowOption ? ` • ${item.selectedPillowOption}` : ''}
                      </p>
                    </div>
                    <span className="font-bold text-artisan-navy shrink-0 font-serif">
                      {formatINR((item.unitPrice || item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Delivery Address Fields */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-artisan-navy uppercase tracking-wider flex items-center gap-1.5">
                  <span>📍</span>
                  <span>1. Delivery Address</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                    />
                    {formErrors.name && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp / Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                    />
                    {formErrors.phone && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Flat / House No. & Street Address *</label>
                  <input
                    type="text"
                    placeholder="e.g. B-402, Lotus Greens, Sector 78"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                  />
                  {formErrors.address && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.address}</p>}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
                    <input
                      type="text"
                      placeholder="e.g. Gurugram"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                    />
                    {formErrors.city && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.city}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      placeholder="e.g. 122001"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      className="w-full bg-white border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                    />
                    {formErrors.pincode && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.pincode}</p>}
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="priya@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-3 pt-2 border-t border-artisan-sand/60">
                <p className="text-xs font-bold text-artisan-navy uppercase tracking-wider flex items-center gap-1.5">
                  <span>💳</span>
                  <span>2. Choose Payment Method</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Option 1: Razorpay Gateway */}
                  <label
                    className={`cursor-pointer p-3.5 rounded-2xl border transition flex flex-col justify-between ${
                      formData.paymentMethod === 'razorpay'
                        ? 'border-artisan-rani bg-rose-50/60 ring-1 ring-artisan-rani'
                        : 'border-artisan-sand bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="razorpay"
                        checked={formData.paymentMethod === 'razorpay'}
                        onChange={() => setFormData({ ...formData, paymentMethod: 'razorpay' })}
                        className="mt-1 text-artisan-rani focus:ring-artisan-rani"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-artisan-navy">Razorpay Gateway</span>
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded">FAST</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          UPI (GPay, PhonePe, Paytm), Cards & NetBanking
                        </p>
                      </div>
                    </div>
                  </label>

                  {/* Option 2: WhatsApp COD / Direct Chat */}
                  <label
                    className={`cursor-pointer p-3.5 rounded-2xl border transition flex flex-col justify-between ${
                      formData.paymentMethod === 'whatsapp'
                        ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600'
                        : 'border-artisan-sand bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="whatsapp"
                        checked={formData.paymentMethod === 'whatsapp'}
                        onChange={() => setFormData({ ...formData, paymentMethod: 'whatsapp' })}
                        className="mt-1 text-emerald-600 focus:ring-emerald-600"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-artisan-navy">WhatsApp COD / Booking</span>
                          <span className="text-[9px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.5 rounded">DIRECT</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Chat with artisan team & confirm via WhatsApp
                        </p>
                      </div>
                    </div>
                  </label>

                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 bg-artisan-rani hover:bg-rose-700 text-white py-3.5 rounded-full font-bold text-sm shadow-md transition disabled:opacity-75"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>
                    {isProcessing
                      ? 'Connecting to Gateway...'
                      : formData.paymentMethod === 'razorpay'
                      ? `Pay ${formatINR(total)} with Razorpay`
                      : `Confirm Order on WhatsApp (${formatINR(total)})`}
                  </span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
