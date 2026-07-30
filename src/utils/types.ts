export interface Shoe {
  id: string;
  brand: string;
  model: string;
  price: number;
  sizes: number[];
  imageUri: string | null;
  stock: number;
  description?: string;
}

export interface CartItem {
  shoe: Shoe;
  selectedSize: number;
  quantity: number;
}

export interface Order {
  id: string;
  date: string; // E.g., '20 Jul 2026'
  time: string; // E.g., '11:30 AM'
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Completed' | 'Cancelled' | 'Refunded';
  shippingAddress: string;
  userName?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
}
