import { User, Product, LoginCredentials, RegisterData, CartItem, Order, UpdateUserData } from '../types';

// Mock data storage
let mockUsers: User[] = [];
let mockProducts: Product[] = [
  {
    id: '1',
    name: 'Sweet Candy Body Splash',
    description: 'A delightful sweet candy fragrance that lasts all day. Perfect for everyday wear.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1687775437790-1094e855a795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwYm9keSUyMHNwcmF5JTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NzEzNTU5MjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Body Splash',
    scent: 'Sweet Candy',
    size: '250ml',
    inStock: true,
  },
  {
    id: '2',
    name: 'Magic Sprinkle Body Splash',
    description: 'Magical and enchanting scent with sparkly notes. Feel the magic!',
    price: 32.99,
    image: 'https://images.unsplash.com/photo-1554057009-4bb718be3f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBmcmFncmFuY2UlMjBzcHJheXxlbnwxfHx8fDE3NzEzNTU5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Body Splash',
    scent: 'Magic Sprinkle',
    size: '250ml',
    inStock: true,
  },
  {
    id: '3',
    name: 'Sexy Coconut Body Splash',
    description: 'Tropical coconut fragrance that transports you to paradise.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1597176159707-0393047b2f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJxdW9pc2UlMjBib2R5JTIwc3BsYXNofGVufDF8fHx8MTc3MTM1NTkyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Body Splash',
    scent: 'Sexy Coconut',
    size: '250ml',
    inStock: true,
  },
  {
    id: '4',
    name: 'Caramel Chocolate Body Splash',
    description: 'Rich and indulgent caramel chocolate scent. Sweet and sophisticated.',
    price: 31.99,
    image: 'https://images.unsplash.com/photo-1554948419-1939083b12cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBwZXJmdW1lJTIwYm90dGxlJTIwY29zbWV0aWN8ZW58MXx8fHwxNzcxMzU1OTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Body Splash',
    scent: 'Caramel Chocolate',
    size: '250ml',
    inStock: true,
  },
];
let mockCart: { [userId: string]: CartItem[] } = {};
let mockOrders: Order[] = [];
let currentUser: User | null = null;

// Simulated API delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authApi = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    await delay();
    
    const user = mockUsers.find(u => u.email === credentials.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // In a real app, you'd verify the password hash
    currentUser = user;
    return { user, token: 'mock-jwt-token-' + user.id };
  },

  async loginWithGoogle(): Promise<{ user: User; token: string }> {
    await delay(1000);
    
    // Simulate Google login
    const googleUser: User = {
      id: 'google-' + Date.now(),
      name: 'Google User',
      email: 'user@gmail.com',
      age: 25,
      phone: '01012345678',
    };
    
    mockUsers.push(googleUser);
    currentUser = googleUser;
    return { user: googleUser, token: 'mock-jwt-token-' + googleUser.id };
  },

  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    await delay();
    
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('Email already registered');
    }
    
    const newUser: User = {
      id: 'user-' + Date.now(),
      name: data.name,
      email: data.email,
      age: data.age,
      phone: data.phone,
    };
    
    mockUsers.push(newUser);
    currentUser = newUser;
    return { user: newUser, token: 'mock-jwt-token-' + newUser.id };
  },

  async forgetPassword(email: string): Promise<{ success: boolean; message: string }> {
    await delay();
    
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      throw new Error('Email not found');
    }
    
    // Simulate sending reset code
    return { success: true, message: 'Reset code sent to your email. Use code: 123456' };
  },

  async resetPassword(email: string, code: string, newPassword: string): Promise<{ success: boolean }> {
    await delay();
    
    // Simulate code verification
    if (code !== '123456') {
      throw new Error('Invalid reset code');
    }
    
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      throw new Error('Email not found');
    }
    
    return { success: true };
  },

  async updateUser(userId: string, data: UpdateUserData): Promise<User> {
    await delay();
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }
    
    if (data.age !== undefined) user.age = data.age;
    if (data.phone !== undefined) user.phone = data.phone;
    
    return user;
  },

  logout() {
    currentUser = null;
  },
};

// Products API
export const productsApi = {
  async getAllProducts(): Promise<Product[]> {
    await delay();
    return [...mockProducts];
  },

  async getProductById(id: string): Promise<Product> {
    await delay();
    const product = mockProducts.find(p => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  },
};

// Cart API
export const cartApi = {
  async getCart(userId: string): Promise<CartItem[]> {
    await delay();
    return mockCart[userId] || [];
  },

  async addToCart(userId: string, productId: string, quantity: number = 1): Promise<CartItem[]> {
    await delay();
    
    if (!mockCart[userId]) {
      mockCart[userId] = [];
    }
    
    const product = mockProducts.find(p => p.id === productId);
    if (!product) {
      throw new Error('Product not found');
    }
    
    const existingItem = mockCart[userId].find(item => item.productId === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      mockCart[userId].push({
        productId,
        quantity,
        product,
      });
    }
    
    return mockCart[userId];
  },

  async removeFromCart(userId: string, productId: string, quantity: number = 1): Promise<CartItem[]> {
    await delay();
    
    if (!mockCart[userId]) {
      return [];
    }
    
    const item = mockCart[userId].find(item => item.productId === productId);
    if (item) {
      item.quantity -= quantity;
      if (item.quantity <= 0) {
        mockCart[userId] = mockCart[userId].filter(item => item.productId !== productId);
      }
    }
    
    return mockCart[userId];
  },

  async deleteFromCart(userId: string, productId: string): Promise<CartItem[]> {
    await delay();
    
    if (!mockCart[userId]) {
      return [];
    }
    
    mockCart[userId] = mockCart[userId].filter(item => item.productId !== productId);
    return mockCart[userId];
  },

  async clearCart(userId: string): Promise<void> {
    await delay();
    mockCart[userId] = [];
  },
};

// Orders API
export const ordersApi = {
  async createOrder(userId: string, address: string, items: CartItem[]): Promise<Order> {
    await delay();
    
    const totalAmount = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    const order: Order = {
      id: 'order-' + Date.now(),
      userId,
      items,
      address,
      totalAmount,
      status: 'pending',
      createdAt: new Date(),
    };
    
    mockOrders.push(order);
    
    // Clear cart after order
    await cartApi.clearCart(userId);
    
    return order;
  },
};
