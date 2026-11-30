export type CategoryType = 'all' | 'sofa-cover' | 'bedsheet' | 'cushion' | 'table-cover' | 'fridge-cover';

export interface Product {
  id: string;
  name: string;
  hindiName?: string;
  category: CategoryType;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  craftTechnique: string;
  fabric: string;
  sizes: string[];
  dimensions: string;
  colors: string[];
  features: string[];
  careInstructions: string[];
  artisanName: string;
  artisanLocation: string;
  inStock: boolean;
  stockCount: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  pompomDetails?: string;

  // Custom configurations (for sofa-covers & bedsheets like kachchaaam.com)
  availableStyles?: string[];
  availableHandrests?: string[];
  availablePillowOptions?: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedStyle?: string;
  selectedHandrest?: string;
  selectedPillowOption?: string;
  selectedColor?: string;
  customNote?: string;
  quantity: number;
  unitPrice: number; // dynamic price for configured variant
}

export interface Coupon {
  code: string;
  discountPercentage?: number;
  flatDiscount?: number;
  minOrderValue: number;
  description: string;
}

export interface CustomerOrderDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  orderNotes?: string;
  paymentMethod: 'razorpay' | 'whatsapp';
}
