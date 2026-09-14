// In-memory data store for FoodFlow demo.
// Rationale: no MongoDB instance is available in this sandbox for a live public demo.
// Rather than leaving all routes as stub handlers returning [], we seed a realistic
// dataset and perform real CRUD + Socket.IO events against it. Swapping this module
// for mongoose models later is a drop-in change since routes only depend on this API.

export type ID = string

export interface Category { id: ID; name: string; nameAr: string; icon: string; color: string; sortOrder: number; isActive: boolean }
export interface MenuItem {
  id: ID; name: string; nameAr: string; description: string; descriptionAr: string
  price: number; cost: number; categoryId: ID; image: string
  isAvailable: boolean; isPopular: boolean; isNew: boolean; prepTime: number
}
export interface Table { id: ID; number: number; name: string; capacity: number; areaId: ID; status: 'empty' | 'occupied' | 'reserved' | 'cleaning'; currentOrderId?: ID }
export interface OrderItem { id: ID; menuItemId: ID; name: string; nameAr: string; quantity: number; unitPrice: number; totalPrice: number; notes: string; status: string }
export interface Order {
  id: ID; orderNumber: string; type: string; status: string; tableId?: ID; tableNumber?: number
  items: OrderItem[]; subtotal: number; tax: number; discount: number; serviceCharge: number; total: number
  paymentMethod: string; paymentStatus: string; notes: string; createdAt: string; updatedAt: string
  cashierId: string; cashierName: string; branchId: string
}
export interface InventoryItem {
  id: ID; name: string; nameAr: string; sku: string; category: string; unit: string
  currentStock: number; minStock: number; maxStock: number; reorderPoint: number
  costPerUnit: number; location: string; lastRestocked: string
}
export interface LoyaltyMember {
  id: ID; name: string; phone: string; email?: string; points: number
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'; totalSpent: number; totalOrders: number; lastVisit: string
}
export interface AppNotification { id: ID; type: string; title: string; message: string; read: boolean; createdAt: string }

let idCounter = 100

function nextId(prefix: string) {
  idCounter += 1
  return `${prefix}-${idCounter}`
}

export const categories: Category[] = [
  { id: 'cat-1', name: 'Appetizers', nameAr: 'المقبلات', icon: '🥗', color: '#22C55E', sortOrder: 1, isActive: true },
  { id: 'cat-2', name: 'Main Course', nameAr: 'الأطباق الرئيسية', icon: '🍖', color: '#FF6B35', sortOrder: 2, isActive: true },
  { id: 'cat-3', name: 'Pizza', nameAr: 'البيتزا', icon: '🍕', color: '#F59E0B', sortOrder: 3, isActive: true },
  { id: 'cat-4', name: 'Beverages', nameAr: 'المشروبات', icon: '🥤', color: '#3B82F6', sortOrder: 4, isActive: true },
  { id: 'cat-5', name: 'Desserts', nameAr: 'الحلويات', icon: '🍰', color: '#EC4899', sortOrder: 5, isActive: true },
]

export const menuItems: MenuItem[] = [
  { id: 'item-1', name: 'Hummus', nameAr: 'حمص', description: 'Creamy hummus with olive oil', descriptionAr: 'حمص كريمي مع زيت زيتون', price: 18, cost: 5, categoryId: 'cat-1', image: 'https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?w=400&h=300&fit=crop', isAvailable: true, isPopular: true, isNew: false, prepTime: 5 },
  { id: 'item-2', name: 'Moutabal', nameAr: 'متبل', description: 'Grilled eggplant with tahini', descriptionAr: 'باذنجان مشوي مع طحينة', price: 20, cost: 6, categoryId: 'cat-1', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&h=300&fit=crop', isAvailable: true, isPopular: false, isNew: false, prepTime: 7 },
  { id: 'item-3', name: 'Grilled Kebab', nameAr: 'كباب مشوي', description: 'Charcoal grilled lamb kebab', descriptionAr: 'كباب لحم غنم مشوي على الفحم', price: 65, cost: 25, categoryId: 'cat-2', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', isAvailable: true, isPopular: true, isNew: false, prepTime: 15 },
  { id: 'item-4', name: 'Grilled Chicken', nameAr: 'دجاج مشوي', description: 'Half chicken with spices', descriptionAr: 'نصف دجاجة مشوية بالتوابل', price: 45, cost: 18, categoryId: 'cat-2', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=300&fit=crop', isAvailable: true, isPopular: true, isNew: false, prepTime: 20 },
  { id: 'item-5', name: 'Margherita Pizza', nameAr: 'بيتزا مارغريتا', description: 'Classic tomato and mozzarella', descriptionAr: 'طماطم وجبنة موزاريلا كلاسيكية', price: 38, cost: 12, categoryId: 'cat-3', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', isAvailable: true, isPopular: true, isNew: true, prepTime: 12 },
  { id: 'item-6', name: 'Pepperoni Pizza', nameAr: 'بيتزا ببروني', description: 'Loaded pepperoni pizza', descriptionAr: 'بيتزا ببروني غنية', price: 42, cost: 14, categoryId: 'cat-3', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', isAvailable: true, isPopular: false, isNew: false, prepTime: 12 },
  { id: 'item-7', name: 'Fresh Orange Juice', nameAr: 'عصير برتقال طازج', description: 'Freshly squeezed orange juice', descriptionAr: 'عصير برتقال طازج معصور', price: 12, cost: 3, categoryId: 'cat-4', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop', isAvailable: true, isPopular: true, isNew: false, prepTime: 3 },
  { id: 'item-8', name: 'Arabic Coffee', nameAr: 'قهوة عربية', description: 'Traditional cardamom coffee', descriptionAr: 'قهوة عربية بالهيل', price: 8, cost: 2, categoryId: 'cat-4', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=300&fit=crop', isAvailable: true, isPopular: false, isNew: false, prepTime: 4 },
  { id: 'item-9', name: 'Kunafa', nameAr: 'كنافة', description: 'Sweet cheese pastry', descriptionAr: 'كنافة بالجبن', price: 25, cost: 9, categoryId: 'cat-5', image: 'https://images.unsplash.com/photo-1615887381395-05c0b6f36de5?w=400&h=300&fit=crop', isAvailable: true, isPopular: true, isNew: false, prepTime: 8 },
  { id: 'item-10', name: 'Baklava', nameAr: 'بقلاوة', description: 'Layered pastry with nuts and honey', descriptionAr: 'معجنات بالمكسرات والعسل', price: 22, cost: 7, categoryId: 'cat-5', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=300&fit=crop', isAvailable: true, isPopular: false, isNew: true, prepTime: 5 },
]

export const tables: Table[] = [
  { id: 't1', number: 1, name: 'Table 1', capacity: 4, areaId: 'area-1', status: 'empty' },
  { id: 't2', number: 2, name: 'Table 2', capacity: 2, areaId: 'area-1', status: 'occupied' },
  { id: 't3', number: 3, name: 'Table 3', capacity: 6, areaId: 'area-1', status: 'empty' },
  { id: 't4', number: 4, name: 'Table 4', capacity: 4, areaId: 'area-1', status: 'reserved' },
  { id: 't5', number: 5, name: 'Table 5', capacity: 8, areaId: 'area-2', status: 'empty' },
  { id: 't6', number: 6, name: 'Table 6', capacity: 2, areaId: 'area-2', status: 'cleaning' },
  { id: 't7', number: 7, name: 'Table 7', capacity: 4, areaId: 'area-2', status: 'empty' },
  { id: 't8', number: 8, name: 'Table 8', capacity: 4, areaId: 'area-2', status: 'occupied' },
]

export const inventoryItems: InventoryItem[] = [
  { id: 'inv-1', name: 'Lamb Meat', nameAr: 'لحم غنم', sku: 'MEAT-001', category: 'Meat', unit: 'kg', currentStock: 32, minStock: 20, maxStock: 100, reorderPoint: 25, costPerUnit: 45, location: 'Freezer A', lastRestocked: '2026-09-10' },
  { id: 'inv-2', name: 'Chicken', nameAr: 'دجاج', sku: 'MEAT-002', category: 'Meat', unit: 'kg', currentStock: 15, minStock: 20, maxStock: 80, reorderPoint: 25, costPerUnit: 22, location: 'Freezer A', lastRestocked: '2026-09-08' },
  { id: 'inv-3', name: 'Mozzarella Cheese', nameAr: 'جبنة موزاريلا', sku: 'DAIRY-001', category: 'Dairy', unit: 'kg', currentStock: 8, minStock: 10, maxStock: 40, reorderPoint: 12, costPerUnit: 30, location: 'Fridge 1', lastRestocked: '2026-09-11' },
  { id: 'inv-4', name: 'Tomatoes', nameAr: 'طماطم', sku: 'VEG-001', category: 'Vegetables', unit: 'kg', currentStock: 45, minStock: 15, maxStock: 60, reorderPoint: 20, costPerUnit: 4, location: 'Produce Storage', lastRestocked: '2026-09-13' },
  { id: 'inv-5', name: 'Orange (fresh)', nameAr: 'برتقال طازج', sku: 'FRUIT-001', category: 'Fruits', unit: 'kg', currentStock: 18, minStock: 10, maxStock: 50, reorderPoint: 15, costPerUnit: 6, location: 'Produce Storage', lastRestocked: '2026-09-12' },
  { id: 'inv-6', name: 'Flour', nameAr: 'طحين', sku: 'DRY-001', category: 'Dry Goods', unit: 'kg', currentStock: 60, minStock: 30, maxStock: 150, reorderPoint: 40, costPerUnit: 3, location: 'Dry Storage', lastRestocked: '2026-09-05' },
]

export const loyaltyMembers: LoyaltyMember[] = [
  { id: 'mem-1', name: 'سارة أحمد', phone: '+966501234567', email: 'sara@example.com', points: 1250, tier: 'gold', totalSpent: 4200, totalOrders: 38, lastVisit: '2026-09-12' },
  { id: 'mem-2', name: 'خالد العتيبي', phone: '+966502345678', points: 320, tier: 'bronze', totalSpent: 980, totalOrders: 9, lastVisit: '2026-09-10' },
  { id: 'mem-3', name: 'منى الحربي', phone: '+966503456789', email: 'mona@example.com', points: 3100, tier: 'platinum', totalSpent: 9600, totalOrders: 74, lastVisit: '2026-09-13' },
  { id: 'mem-4', name: 'عبدالله القحطاني', phone: '+966504567890', points: 780, tier: 'silver', totalSpent: 2400, totalOrders: 21, lastVisit: '2026-09-09' },
]

export const notifications: AppNotification[] = [
  { id: 'ntf-1', type: 'inventory_low', title: 'مخزون منخفض', message: 'جبنة موزاريلا أقل من الحد الأدنى', read: false, createdAt: new Date().toISOString() },
  { id: 'ntf-2', type: 'order_ready', title: 'طلب جاهز', message: 'الطلب #1042 جاهز للتقديم', read: false, createdAt: new Date().toISOString() },
]

export const orders: Order[] = [
  {
    id: 'ord-1', orderNumber: '1041', type: 'dine-in', status: 'served', tableId: 't2', tableNumber: 2,
    items: [
      { id: 'oi-1', menuItemId: 'item-3', name: 'Grilled Kebab', nameAr: 'كباب مشوي', quantity: 2, unitPrice: 65, totalPrice: 130, notes: '', status: 'served' },
    ],
    subtotal: 130, tax: 19.5, discount: 0, serviceCharge: 6.5, total: 156, paymentMethod: 'card', paymentStatus: 'paid',
    notes: '', createdAt: new Date(Date.now() - 3600_000).toISOString(), updatedAt: new Date().toISOString(),
    cashierId: '2', cashierName: 'فاطمة الكاشير', branchId: 'branch-001',
  },
  {
    id: 'ord-2', orderNumber: '1042', type: 'takeaway', status: 'preparing', items: [
      { id: 'oi-2', menuItemId: 'item-5', name: 'Margherita Pizza', nameAr: 'بيتزا مارغريتا', quantity: 1, unitPrice: 38, totalPrice: 38, notes: '', status: 'preparing' },
      { id: 'oi-3', menuItemId: 'item-7', name: 'Fresh Orange Juice', nameAr: 'عصير برتقال طازج', quantity: 2, unitPrice: 12, totalPrice: 24, notes: '', status: 'preparing' },
    ], subtotal: 62, tax: 9.3, discount: 0, serviceCharge: 0, total: 71.3, paymentMethod: 'cash', paymentStatus: 'paid',
    notes: '', createdAt: new Date(Date.now() - 900_000).toISOString(), updatedAt: new Date().toISOString(),
    cashierId: '2', cashierName: 'فاطمة الكاشير', branchId: 'branch-001',
  },
]

export function computeTotals(items: OrderItem[], taxRate = 0.15, serviceRate = 0.05) {
  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0)
  const tax = Math.round(subtotal * taxRate * 100) / 100
  const serviceCharge = Math.round(subtotal * serviceRate * 100) / 100
  const total = Math.round((subtotal + tax + serviceCharge) * 100) / 100
  return { subtotal, tax, serviceCharge, total }
}

export function createOrder(input: Partial<Order> & { items: OrderItem[] }): Order {
  const totals = computeTotals(input.items)
  const order: Order = {
    id: nextId('ord'),
    orderNumber: String(1043 + orders.length),
    type: input.type || 'dine-in',
    status: 'pending',
    tableId: input.tableId,
    tableNumber: input.tableNumber,
    items: input.items,
    ...totals,
    discount: input.discount || 0,
    paymentMethod: input.paymentMethod || 'cash',
    paymentStatus: input.paymentStatus || 'pending',
    notes: input.notes || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    cashierId: input.cashierId || 'unknown',
    cashierName: input.cashierName || 'Unknown',
    branchId: 'branch-001',
  }
  orders.unshift(order)
  if (order.tableId) {
    const table = tables.find(t => t.id === order.tableId)
    if (table) { table.status = 'occupied'; table.currentOrderId = order.id }
  }
  return order
}

export function dashboardSummary() {
  const todayOrders = orders.length
  const revenue = orders.reduce((s, o) => s + o.total, 0)
  const avgOrder = todayOrders ? revenue / todayOrders : 0
  const topItemsMap = new Map<string, { name: string; nameAr: string; quantity: number; revenue: number }>()
  for (const o of orders) {
    for (const it of o.items) {
      const cur = topItemsMap.get(it.menuItemId) || { name: it.name, nameAr: it.nameAr, quantity: 0, revenue: 0 }
      cur.quantity += it.quantity
      cur.revenue += it.totalPrice
      topItemsMap.set(it.menuItemId, cur)
    }
  }
  const topItems = [...topItemsMap.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  const lowStock = inventoryItems.filter(i => i.currentStock <= i.reorderPoint)
  return {
    todayOrders, revenue: Math.round(revenue * 100) / 100, avgOrder: Math.round(avgOrder * 100) / 100,
    occupiedTables: tables.filter(t => t.status === 'occupied').length,
    totalTables: tables.length,
    topItems, lowStockCount: lowStock.length, loyaltyMembers: loyaltyMembers.length,
    pendingOrders: orders.filter(o => o.status === 'pending' || o.status === 'preparing').length,
  }
}
