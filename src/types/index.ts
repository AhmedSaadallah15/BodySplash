export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  phone: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  scent: string;
  size: string;
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  address: string;
  totalAmount: number;
  status: string;
  createdAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  age: number;
  phone: string;
  password: string;
}

export interface UpdateUserData {
  age?: number;
  phone?: string;
}
