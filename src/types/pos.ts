export type FoodType = 'veg' | 'non-veg' | 'egg';

export type ThemeMode = 'light' | 'dark';

export type UiScale = 'sm' | 'md' | 'lg';

export type NavSection = 'billing';

export interface CategoryItem {
  id: string;
  name: string;
  enabled: boolean;
  order: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ProductAddOn {
  id: string;
  name: string;
  price: number;
  foodType?: FoodType;
}

export interface MenuProduct {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  image: string;
  foodType: FoodType;
  availability: boolean;
  bestseller: boolean;
  description: string;
  variants?: ProductVariant[];
  addOns: ProductAddOn[];
  preparationTime: number;
}

export interface SelectedCustomization {
  variant?: ProductVariant;
  addOns: ProductAddOn[];
  note?: string;
}

export interface CartItem {
  cartItemKey: string;
  product: MenuProduct;
  quantity: number;
  unitPrice: number;
  customization: SelectedCustomization;
}

export interface HeldOrder {
  id: string;
  label: string;
  orderType: OrderType;
  tableNo: string;
  customerName: string;
  items: CartItem[];
  discountType: DiscountType;
  discountValue: number;
  heldAt: string;
}

export type FoodTypeFilter = 'all' | 'veg' | 'non-veg';

export type OrderType = 'Dine-In' | 'Takeaway' | 'Delivery';

export type DiscountType = 'percent' | 'flat';

export type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Split';
