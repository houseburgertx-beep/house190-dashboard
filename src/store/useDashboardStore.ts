import { create } from 'zustand';
import {
  Coupon,
  DeliveryArea,
  DeliveryOrder,
  INITIAL_AREAS,
  INITIAL_COUPONS,
  INITIAL_MENU,
  INITIAL_MOTOBOYS,
  INITIAL_ORDERS,
  INITIAL_TABLES,
  MenuCategory,
  Motoboy,
  OrderStatus,
  RestaurantTable,
} from '../data/mockData';

export interface RestaurantConfig {
  id: number;
  name: string;
  fantasy_name: string;
  operatorName: string;
  operatorRole: string;
  opened: boolean;
  is_delivery_active: boolean;
  is_withdrawal_active: boolean;
  time_to_delivery: number;
  time_to_withdrawal: number;
  delivery_minimum_price: number;
  withdrawal_minimum_price: number;
  auto_accept: boolean;
  ifood_auto_accept: boolean;
  auto_print_delivery: boolean;
  notify_whatsapp: boolean;
  payment_at_withdrawal: boolean;
  is_distance_by_path: boolean;
  cep_required: boolean;
  use_all_kanbans: boolean;
  wpp_connected: boolean;
  printer_connected: boolean;
  has_nfce: boolean;
  has_ifood: boolean;
  has_99food: boolean;
  neemo_token: boolean;
  use_routing: boolean;
}

interface DashboardState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  loggedIn: boolean;
  login: () => void;
  logout: () => void;

  user: RestaurantConfig;
  updateUser: (patch: Partial<RestaurantConfig>) => void;

  orders: DeliveryOrder[];
  selectedOrderIds: number[];
  toggleOrderSelect: (basketId: number) => void;
  clearSelection: () => void;
  advanceOrderStatus: (basketId: number, targetStatus?: OrderStatus, motoboyId?: number | null) => void;
  cancelOrder: (basketId: number, reason?: string) => void;
  addPayment: (basketId: number, method: string, value: number) => void;
  createOrder: (order: DeliveryOrder) => void;
  finishDeliveredBatch: () => number;

  motoboys: Motoboy[];
  addMotoboy: (m: Omit<Motoboy, 'id' | 'deliveriesToday'>) => void;
  toggleMotoboy: (id: number) => void;

  coupons: Coupon[];
  toggleCoupon: (id: number) => void;
  addCoupon: (c: Omit<Coupon, 'id' | 'used'>) => void;

  areas: DeliveryArea[];
  toggleArea: (id: number) => void;
  updateAreaFee: (id: number, fee: number) => void;

  menu: MenuCategory[];
  toggleProductAvailability: (categoryId: number, productId: number) => void;
  toggleProductDelivery: (categoryId: number, productId: number) => void;
  addMenuProduct: (categoryId: number, product: { name: string; description: string; price: number; deliveryPrice?: number; pdvCode?: string }) => void;

  tables: RestaurantTable[];
  closedTables: { id: number; label: string; total: number; closedAt: string }[];
  updateTableStatus: (id: number, status: RestaurantTable['status']) => void;
  addItemsToTable: (tableId: number, newItems: { id: number; name: string; qty: number; price: number }[], tableLabel?: string) => void;
  closeTable: (tableId: number) => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  sidebarOpen: localStorage.getItem('@gddashboard:isSidebarOpen') === 'true',
  toggleSidebar: () =>
    set((s) => {
      const next = !s.sidebarOpen;
      localStorage.setItem('@gddashboard:isSidebarOpen', String(next));
      return { sidebarOpen: next };
    }),
  setSidebarOpen: (open) => {
    localStorage.setItem('@gddashboard:isSidebarOpen', String(open));
    set({ sidebarOpen: open });
  },

  loggedIn: true,
  login: () => set({ loggedIn: true }),
  logout: () => set({ loggedIn: false }),

  user: {
    id: 190,
    name: 'centraldeproducaohouse190',
    fantasy_name: 'Central de Produção House 190',
    operatorName: 'Gerente',
    operatorRole: 'Administrador',
    opened: true,
    is_delivery_active: true,
    is_withdrawal_active: true,
    time_to_delivery: 40,
    time_to_withdrawal: 20,
    delivery_minimum_price: 25,
    withdrawal_minimum_price: 0,
    auto_accept: false,
    ifood_auto_accept: false,
    auto_print_delivery: true,
    notify_whatsapp: true,
    payment_at_withdrawal: true,
    is_distance_by_path: true,
    cep_required: false,
    use_all_kanbans: true,
    wpp_connected: true,
    printer_connected: true,
    has_nfce: true,
    has_ifood: true,
    has_99food: true,
    neemo_token: true,
    use_routing: true,
  },
  updateUser: (patch) => set((s) => ({ user: { ...s.user, ...patch } })),

  orders: INITIAL_ORDERS,
  selectedOrderIds: [],
  toggleOrderSelect: (basketId) =>
    set((s) => {
      if (s.selectedOrderIds.includes(basketId)) {
        return { selectedOrderIds: s.selectedOrderIds.filter((id) => id !== basketId) };
      }
      if (s.selectedOrderIds.length >= 10) return s;
      return { selectedOrderIds: [...s.selectedOrderIds, basketId] };
    }),
  clearSelection: () => set({ selectedOrderIds: [] }),

  advanceOrderStatus: (basketId, targetStatus, motoboyId) =>
    set((s) => {
      const nextMap: Record<OrderStatus, OrderStatus> = {
        pending: 'accepted',
        accepted: 'ready',
        ready: 'ongoing',
        ongoing: 'delivered',
        delivered: 'delivered',
        canceled: 'canceled',
      };
      const assignedMoto = motoboyId ? s.motoboys.find((m) => m.id === motoboyId) : undefined;
      return {
        orders: s.orders.map((o) => {
          if (o.basket.id !== basketId) return o;
          const next = targetStatus || (o.with_withdrawal && o.basket.order_status === 'ready' ? 'delivered' : nextMap[o.basket.order_status]);
          const nowIso = new Date().toISOString();
          return {
            ...o,
            accepted_at: next === 'accepted' ? nowIso : o.accepted_at,
            ready_at: next === 'ready' ? nowIso : o.ready_at,
            motoboy: assignedMoto
              ? { id: assignedMoto.id, name: assignedMoto.name, phone: assignedMoto.phone }
              : o.motoboy,
            basket: { ...o.basket, order_status: next },
          };
        }),
      };
    }),

  cancelOrder: (basketId) =>
    set((s) => ({
      orders: s.orders.map((o) =>
        o.basket.id === basketId
          ? {
              ...o,
              basket: {
                ...o.basket,
                order_status: 'canceled',
                canceled_at: new Date().toISOString(),
              },
            }
          : o
      ),
    })),

  addPayment: (basketId, method, value) =>
    set((s) => ({
      orders: s.orders.map((o) => {
        if (o.basket.id !== basketId) return o;
        const payments = [
          ...o.payments,
          { id: Date.now(), method, value, createdAt: new Date().toISOString() },
        ];
        const paid = payments.reduce((acc, p) => acc + p.value, 0);
        return {
          ...o,
          payments,
          is_paid: paid >= o.total_delivery_price - 0.01,
        };
      }),
    })),

  createOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),

  finishDeliveredBatch: () => {
    const s = get();
    const paidDelivered = s.orders.filter(
      (o) => o.basket.order_status === 'delivered' && o.is_paid
    ).length;
    set({
      orders: s.orders.filter(
        (o) => !(o.basket.order_status === 'delivered' && o.is_paid)
      ),
    });
    return paidDelivered;
  },

  motoboys: INITIAL_MOTOBOYS,
  addMotoboy: (m) =>
    set((s) => ({
      motoboys: [...s.motoboys, { ...m, id: Date.now(), deliveriesToday: 0 }],
    })),
  toggleMotoboy: (id) =>
    set((s) => ({
      motoboys: s.motoboys.map((m) => (m.id === id ? { ...m, active: !m.active } : m)),
    })),

  coupons: INITIAL_COUPONS,
  toggleCoupon: (id) =>
    set((s) => ({
      coupons: s.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    })),
  addCoupon: (c) =>
    set((s) => ({
      coupons: [...s.coupons, { ...c, id: Date.now(), used: 0 }],
    })),

  areas: INITIAL_AREAS,
  toggleArea: (id) =>
    set((s) => ({
      areas: s.areas.map((a) => (a.id === id ? { ...a, active: !a.active } : a)),
    })),
  updateAreaFee: (id, fee) =>
    set((s) => ({
      areas: s.areas.map((a) => (a.id === id ? { ...a, fee } : a)),
    })),

  menu: INITIAL_MENU,
  toggleProductAvailability: (categoryId, productId) =>
    set((s) => ({
      menu: s.menu.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              products: cat.products.map((p) =>
                p.id === productId ? { ...p, available: !p.available } : p
              ),
            }
      ),
    })),
  toggleProductDelivery: (categoryId, productId) =>
    set((s) => ({
      menu: s.menu.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              products: cat.products.map((p) =>
                p.id === productId ? { ...p, availableInDelivery: !(p.availableInDelivery ?? true) } : p
              ),
            }
      ),
    })),
  addMenuProduct: (categoryId, product) =>
    set((s) => ({
      menu: s.menu.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              products: [
                ...cat.products,
                {
                  id: Date.now(),
                  name: product.name,
                  description: product.description,
                  price: product.price,
                  deliveryPrice: product.deliveryPrice ?? product.price,
                  pdvCode: product.pdvCode || `PRD-${Math.floor(100 + Math.random() * 900)}`,
                  available: true,
                  availableInDelivery: true,
                  imageBg: cat.imageBg,
                  imageEmoji: cat.imageEmoji,
                },
              ],
            }
      ),
    })),

  tables: INITIAL_TABLES,
  closedTables: [],
  updateTableStatus: (id, status) =>
    set((s) => ({
      tables: s.tables.map((t) =>
        t.id === id
          ? {
              ...t,
              status,
              clientName: status === 'available' ? undefined : t.clientName || `${t.kind === 'comanda' ? 'Comanda' : 'Mesa'} ${t.number}`,
              total: status === 'available' ? undefined : t.total || 0,
              openedAt: status === 'available' ? undefined : t.openedAt || new Date().toISOString(),
            }
          : t
      ),
    })),
  addItemsToTable: (tableId, newItems, tableLabel) =>
    set((s) => ({
      tables: s.tables.map((t) => {
        if (t.id !== tableId) return t;
        const merged = [...(t.items || [])];
        for (const ni of newItems) {
          const found = merged.find((i) => i.id === ni.id);
          if (found) found.qty += ni.qty;
          else merged.push({ ...ni });
        }
        const total = merged.reduce((acc, i) => acc + i.qty * i.price, 0);
        return {
          ...t,
          status: 'busy',
          guests: t.guests || 1,
          clientName: tableLabel || t.clientName || `${t.kind === 'comanda' ? 'Comanda' : 'Mesa'} ${t.number}`,
          total,
          openedAt: t.openedAt || new Date().toISOString(),
          items: merged,
        };
      }),
    })),
  closeTable: (tableId) =>
    set((s) => {
      const target = s.tables.find((t) => t.id === tableId);
      const closedEntry =
        target && (target.total || 0) > 0
          ? [
              {
                id: Date.now(),
                label: `${target.kind === 'comanda' ? 'Comanda' : 'Mesa'} ${target.number}`,
                total: target.total || 0,
                closedAt: new Date().toISOString(),
              },
            ]
          : [];
      return {
        closedTables: [...closedEntry, ...s.closedTables],
        tables: s.tables.map((t) =>
          t.id === tableId
            ? { ...t, status: 'available', guests: undefined, clientName: undefined, total: undefined, openedAt: undefined, items: [] }
            : t
        ),
      };
    }),
}));
