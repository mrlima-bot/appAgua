
export interface Category {
  id: string;
  name: string;
  color?: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string; // Referência ao ID da categoria
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  unit: string;
  isPromo?: boolean;
  isActive?: boolean; // Novo campo para pausar/ativar
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface LoyaltySettings {
  enabled: boolean;
  pointsPerReal: number;
  redemptionThreshold: number;
  redemptionValue: number;
}

/* Fix: Added DeliveryPerson interface to resolve module export errors in delivery components */
export interface DeliveryPerson {
  id: string;
  name: string;
  phone: string;
  password?: string;
  avatar: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  address: string;
  scheduledTime: string;
  createdAt: Date;
  pointsEarned: number;
  discountApplied: number;
  /* Fix: Added deliveryPersonId to support tracking order assignments in the delivery dashboard */
  deliveryPersonId?: string;
}

export interface UserLocation {
  lat: number;
  lng: number;
  address: string;
}
