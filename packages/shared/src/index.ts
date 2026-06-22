/**
 * Shared API contract types — imported by the storefront, admin panel and backend.
 * Keep this file framework-agnostic (no runtime deps) so every app can use it.
 *
 * Money convention: all prices are integers in the smallest currency unit (paise).
 * Format for display on the client, never store floats.
 */

export const CURRENCY = 'INR' as const;

export type Role = 'CUSTOMER' | 'ADMIN';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

export type PaymentMethod = 'COD';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  emailVerified: boolean;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: PublicUser;
  tokens: AuthTokens;
}

export interface RegisterResponse {
  user: PublicUser;
  /** Email verification link. In dev (no mailer) this is surfaced to the client. */
  verifyUrl: string;
}

export interface VerifyEmailInput {
  token: string;
}

export interface ResendVerificationInput {
  email: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  productCount?: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  position: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** integer paise */
  price: number;
  /** integer paise, original price for strike-through; null when not discounted */
  compareAtPrice: number | null;
  stock: number;
  sku: string | null;
  /** phone brand the cover fits, e.g. "Apple" */
  brand: string | null;
  /** phone model the cover fits, e.g. "iPhone 15 Pro" */
  phoneModel: string | null;
  material: string | null;
  color: string | null;
  rating: number;
  numReviews: number;
  isActive: boolean;
  category: Pick<Category, 'id' | 'name' | 'slug'>;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  itemCount: number;
}

export interface Address {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

/** A saved address persisted to a customer's account. */
export interface SavedAddress extends Address {
  id: string;
  isDefault: boolean;
}

export type AddressInput = Address & { isDefault?: boolean };

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  orderCount: number;
}

export interface UpdateProfileInput {
  name: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  /** integer paise, snapshot at purchase time */
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

/* ----------------------------- Request payloads ---------------------------- */

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface CheckoutInput {
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
}

export interface ProductInput {
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number | null;
  stock: number;
  sku?: string | null;
  brand?: string | null;
  phoneModel?: string | null;
  material?: string | null;
  color?: string | null;
  categoryId: string;
  isActive?: boolean;
  images?: { url: string; alt?: string | null }[];
}

/* ------------------------------ API envelopes ------------------------------ */

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ProductQuery {
  q?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'rating';
  page?: number;
  pageSize?: number;
}
