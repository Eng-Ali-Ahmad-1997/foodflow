// Core Types for FoodFlow

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  branchId?: string;
  permissions: Permission[];
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'manager' | 'cashier' | 'chef' | 'owner';

export type Permission = 
  | 'pos:access'
  | 'pos:checkout'
  | 'tables:manage'
  | 'menu:manage'
  | 'inventory:manage'
  | 'reports:view'
  | 'loyalty:manage'
  | 'settings:manage'
  | 'staff:manage';

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  timezone: string;
  settings: BranchSettings;
  isActive: boolean;
}

export interface BranchSettings {
  currency: string;
  taxRate: number;
  serviceCharge: number;
  workingHours: WorkingHours;
  receiptFooter: string;
}

export interface WorkingHours {
  [day: string]: { open: string; close: string; isOpen: boolean };
}

export interface Table {
  id: string;
  number: number;
  name: string;
  capacity: number;
  areaId: string;
  status: TableStatus;
  currentOrderId?: string;
  qrCode: string;
  position: { x: number; y: number };
  shape: 'circle' | 'square' | 'rectangle';
  isActive: boolean;
}

export type TableStatus = 'empty' | 'occupied' | 'reserved' | 'cleaning';

export interface Area {
  id: string;
  name: string;
  color: string;
  tables: Table[];
  isActive: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  cost: number;
  categoryId: string;
  image: string;
  images: string[];
  ingredients: MenuItemIngredient[];
  modifiers: Modifier[];
  tags: string[];
  isAvailable: boolean;
  isPopular: boolean;
  isNew: boolean;
  prepTime: number; // minutes
  calories?: number;
  allergens: string[];
  options: MenuItemOption[];
}

export interface MenuItemIngredient {
  ingredientId: string;
  quantity: number;
  unit: string;
}

export interface Modifier {
  id: string;
  name: string;
  nameAr: string;
  options: ModifierOption[];
  required: boolean;
  maxSelections: number;
}

export interface ModifierOption {
  id: string;
  name: string;
  nameAr: string;
  price: number;
}

export interface MenuItemOption {
  id: string;
  name: string;
  nameAr: string;
  price: number;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  color: string;
  image?: string;
  sortOrder: number;
  isActive: boolean;
  itemCount: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  type: OrderType;
  status: OrderStatus;
  tableId?: string;
  tableNumber?: number;
  customerId?: string;
  customerName?: string;
  customerPhone?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  serviceCharge: number;
  total: number;
  tip?: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  notes: string;
  source: OrderSource;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  cashierId: string;
  cashierName: string;
  branchId: string;
}

export type OrderType = 'dine-in' | 'takeaway' | 'delivery' | 'drive-thru';
export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled' | 'refunded';
export type PaymentMethod = 'cash' | 'card' | 'wallet' | 'loyalty' | 'split';
export type PaymentStatus = 'pending' | 'paid' | 'partial' | 'refunded';
export type OrderSource = 'pos' | 'qr' | 'app' | 'phone';

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  nameAr: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  modifiers: SelectedModifier[];
  notes: string;
  status: OrderItemStatus;
  prepTime: number;
  startedAt?: Date;
  completedAt?: Date;
}

export type OrderItemStatus = 'pending' | 'preparing' | 'ready' | 'served';

export interface SelectedModifier {
  modifierId: string;
  modifierName: string;
  options: SelectedModifierOption[];
}

export interface SelectedModifierOption {
  optionId: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  nameAr: string;
  image: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  modifiers: SelectedModifier[];
  notes: string;
  prepTime: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  itemCount: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  nameAr: string;
  sku: string;
  category: string;
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  reorderQuantity: number;
  costPerUnit: number;
  supplierId?: string;
  location: string;
  expiryDate?: Date;
  isActive: boolean;
  lastRestocked?: Date;
  consumptionRate: number; // per day
  alerts: InventoryAlert[];
}

export interface InventoryAlert {
  id: string;
  type: 'low_stock' | 'expired' | 'overstock' | 'reorder';
  message: string;
  severity: 'low' | 'medium' | 'high';
  createdAt: Date;
  resolvedAt?: Date;
}

export interface InventoryTransaction {
  id: string;
  itemId: string;
  type: 'in' | 'out' | 'adjustment' | 'waste';
  quantity: number;
  unitCost: number;
  totalCost: number;
  reason: string;
  referenceId?: string;
  referenceType?: string;
  performedBy: string;
  performedByName: string;
  createdAt: Date;
}

export interface DailyReport {
  date: Date;
  branchId: string;
  totalOrders: number;
  totalRevenue: number;
  totalTax: number;
  totalDiscounts: number;
  totalTips: number;
  averageOrderValue: number;
  ordersByType: Record<OrderType, number>;
  ordersByPayment: Record<PaymentMethod, number>;
  topItems: TopItem[];
  hourlySales: HourlySale[];
  staffPerformance: StaffPerformance[];
}

export interface TopItem {
  menuItemId: string;
  name: string;
  nameAr: string;
  quantity: number;
  revenue: number;
  image: string;
}

export interface HourlySale {
  hour: number;
  orders: number;
  revenue: number;
}

export interface StaffPerformance {
  userId: string;
  name: string;
  ordersProcessed: number;
  revenue: number;
  averageProcessingTime: number;
}

export interface LoyaltyMember {
  id: string;
  name: string;
  phone: string;
  email?: string;
  points: number;
  tier: LoyaltyTier;
  totalSpent: number;
  totalOrders: number;
  favoriteItems: string[];
  lastVisit?: Date;
  birthday?: Date;
  isActive: boolean;
  createdAt: Date;
}

export type LoyaltyTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface LoyaltyTransaction {
  id: string;
  memberId: string;
  type: 'earn' | 'redeem' | 'bonus' | 'expire';
  points: number;
  description: string;
  orderId?: string;
  createdAt: Date;
}

export interface LoyaltyReward {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  pointsCost: number;
  discountValue: number;
  discountType: 'percentage' | 'fixed';
  isActive: boolean;
  expiryDate?: Date;
}

export interface Subscription {
  id: string;
  memberId: string;
  plan: SubscriptionPlan;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  autoRenew: boolean;
  benefits: string[];
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  duration: number; // days
  benefits: string[];
  isActive: boolean;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  read: boolean;
  createdAt: Date;
}

export type NotificationType = 
  | 'order_new'
  | 'order_ready'
  | 'order_cancelled'
  | 'inventory_low'
  | 'inventory_expired'
  | 'loyalty_points'
  | 'staff_alert'
  | 'system';

export interface AIRecommendation {
  id: string;
  customerId: string;
  items: RecommendedItem[];
  confidence: number;
  reason: string;
  createdAt: Date;
}

export interface RecommendedItem {
  menuItemId: string;
  name: string;
  nameAr: string;
  image: string;
  price: number;
  confidence: number;
  reason: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: PaginationMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Socket Events
export interface SocketEvents {
  'order:new': Order;
  'order:update': Order;
  'order:ready': Order;
  'table:update': Table;
  'inventory:alert': InventoryAlert;
  'notification': Notification;
}

// Filter Types
export interface OrderFilter {
  status?: OrderStatus[];
  type?: OrderType[];
  dateFrom?: Date;
  dateTo?: Date;
  tableId?: string;
  customerId?: string;
  cashierId?: string;
}

export interface ReportFilter {
  dateFrom: Date;
  dateTo: Date;
  branchId?: string;
  groupBy?: 'day' | 'week' | 'month';
}
