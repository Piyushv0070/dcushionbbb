import { CartItem, Product, CustomerOrderDetails } from '../types';

export const WHATSAPP_PHONE_NUMBER = '919876543210'; // Brand Official WhatsApp Support
export const BRAND_NAME = 'Embroide X Cushion';

/**
 * Format currency in Indian Rupees
 */
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Generate a WhatsApp URL to query or order a specific single product with all selected options
 */
export const generateSingleProductWhatsAppUrl = (
  product: Product,
  selectedSize?: string,
  config?: {
    style?: string;
    handrest?: string;
    pillowOption?: string;
    customNote?: string;
    unitPrice?: number;
  }
): string => {
  const sizeText = selectedSize ? `*Selected Size:* ${selectedSize}` : `*Dimensions:* ${product.dimensions}`;
  const styleText = config?.style ? `\n*Style:* ${config.style}` : '';
  const handrestText = config?.handrest ? `\n*Handrest:* ${config.handrest}` : '';
  const pillowText = config?.pillowOption ? `\n*Pillow Covers:* ${config.pillowOption}` : '';
  const customText = config?.customNote ? `\n*Customization Request:* ${config.customNote}` : '';
  const priceDisplay = config?.unitPrice ? formatINR(config.unitPrice) : formatINR(product.price);

  const message = `Namaste ${BRAND_NAME} Team! 🙏
I would like to order / enquire about this handcrafted piece:

*Product:* ${product.name}
*Price:* ${priceDisplay}
${sizeText}${styleText}${handrestText}${pillowText}
*Craft:* ${product.craftTechnique}
*Artisan Cluster:* ${product.artisanName} (${product.artisanLocation})${customText}

Could you please confirm availability and dispatch timeline? Thank you! ✨`;

  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};

/**
 * Generate a WhatsApp URL for an entire cart checkout
 */
export const generateCartCheckoutWhatsAppUrl = (
  items: CartItem[],
  subtotal: number,
  discount: number,
  total: number,
  appliedCoupon?: string | null,
  customer?: Partial<CustomerOrderDetails>
): string => {
  const itemsList = items
    .map((item, idx) => {
      const configDetails = [
        item.selectedStyle ? `Style: ${item.selectedStyle}` : null,
        item.selectedHandrest ? `Handrest: ${item.selectedHandrest}` : null,
        item.selectedPillowOption ? `Pillows: ${item.selectedPillowOption}` : null
      ]
        .filter(Boolean)
        .join(' | ');

      return `${idx + 1}. *${item.product.name}*\n   • Size: ${item.selectedSize}${configDetails ? `\n   • Config: ${configDetails}` : ''}\n   • Qty: ${item.quantity}\n   • Price: ${formatINR(item.unitPrice * item.quantity)}${item.customNote ? `\n   • Custom note: "${item.customNote}"` : ''}`;
    })
    .join('\n\n');

  const customerDetailsText = customer && customer.name
    ? `\n*Customer Delivery Details:*
• Name: ${customer.name}
• Phone: ${customer.phone || 'N/A'}
• Address: ${customer.address || ''}, ${customer.city || ''} - ${customer.pincode || ''}
${customer.orderNotes ? `• Notes: ${customer.orderNotes}` : ''}`
    : '\n*(Please share your delivery address with us in this chat)*';

  const couponText = appliedCoupon && discount > 0 ? `\n*Coupon Applied:* ${appliedCoupon} (-${formatINR(discount)})` : '';
  const shippingText = total >= 999 ? 'FREE (Special Offer 🎉)' : '₹99';

  const message = `Namaste ${BRAND_NAME} Team! 🧵✨
I want to place an order for the following handcrafted soft furnishings:

${itemsList}

-------------------------
*Subtotal:* ${formatINR(subtotal)}${couponText}
*Shipping:* ${shippingText}
*Total Payable:* ${formatINR(total)}
-------------------------
*Payment Preference:* WhatsApp Direct / UPI Pay / COD
${customerDetailsText}

Please confirm my order and share the UPI QR / Payment link. Looking forward to receiving this artisan craft! 🪡❤️`;

  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};

/**
 * Generate a direct WhatsApp inquiry link
 */
export const generateGeneralWhatsAppUrl = (inquiryType: string = 'General Inquiry'): string => {
  const message = `Hello ${BRAND_NAME}! 🌸
I visited your website and have a question regarding: *${inquiryType}*.
Could you please assist me?`;

  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};
