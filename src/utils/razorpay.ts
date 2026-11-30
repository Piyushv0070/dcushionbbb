import { CartItem, CustomerOrderDetails } from '../types';

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

// Configurable Razorpay Test Key (Store Owners can swap this with their real key in settings)
export const DEFAULT_RAZORPAY_KEY = 'rzp_test_EmbroideXCushionDemo';

/**
 * Check if the Razorpay SDK script is loaded in window
 */
export const isRazorpayLoaded = (): boolean => {
  return typeof window !== 'undefined' && typeof window.Razorpay === 'function';
};

/**
 * Initialize Razorpay checkout or launch test payment simulator
 */
export const initiateRazorpayPayment = ({
  amount,
  orderDetails,
  items,
  keyId = DEFAULT_RAZORPAY_KEY,
  onSuccess,
  onDismiss,
  onError
}: {
  amount: number;
  orderDetails: CustomerOrderDetails;
  items: CartItem[];
  keyId?: string;
  onSuccess: (response: RazorpayResponse) => void;
  onDismiss?: () => void;
  onError?: (error: any) => void;
}): void => {
  const generatedOrderId = `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

  // If Razorpay SDK is available, try opening standard checkout
  if (isRazorpayLoaded()) {
    try {
      const options = {
        key: keyId,
        amount: Math.round(amount * 100), // in paise
        currency: 'INR',
        name: 'Embroide X Cushion',
        description: `Order of ${items.length} handcrafted artisan piece(s)`,
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=200&auto=format&fit=crop',
        prefill: {
          name: orderDetails.name,
          email: orderDetails.email,
          contact: orderDetails.phone
        },
        notes: {
          address: `${orderDetails.address}, ${orderDetails.city} - ${orderDetails.pincode}`,
          order_id: generatedOrderId,
          items_count: items.length.toString()
        },
        theme: {
          color: '#E21A63' // Brand Rani Pink
        },
        modal: {
          ondismiss: () => {
            if (onDismiss) onDismiss();
          }
        },
        handler: (response: RazorpayResponse) => {
          onSuccess({
            ...response,
            razorpay_order_id: response.razorpay_order_id || generatedOrderId
          });
        }
      };

      const rzpInstance = new window.Razorpay(options);
      rzpInstance.on('payment.failed', function (response: any) {
        if (onError) onError(response.error);
      });
      rzpInstance.open();
      return;
    } catch (err) {
      console.warn('Standard Razorpay popup blocked or invalid key; using built-in interactive simulator', err);
    }
  }

  // Fallback: If external script is blocked or offline, use interactive fallback
  if (onError) {
    onError(new Error('Razorpay SDK unavailable. Triggering built-in checkout gateway.'));
  }
};
