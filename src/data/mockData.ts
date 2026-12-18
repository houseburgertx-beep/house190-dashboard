export type SalesChannel = 'TAKEAT' | 'IFOOD' | '99FOOD' | 'NEEMO';
export type OrderStatus = 'pending' | 'accepted' | 'ready' | 'ongoing' | 'delivered' | 'canceled';

export interface OrderItem {
  id: number;
  name: string;
  qty: number;
  unitPrice: number;
  obs?: string;
  complements?: { name: string; qty: number; price: number }[];
}

export interface OrderPayment {
  id: number;
  method: string;
  value: number;
  createdAt: string;
}

export interface DeliveryOrder {
  session_id: number;
  basket: {
    id: number;
    basket_id: number;
    order_status: OrderStatus;
    start_time: string;
    canceled_at?: string;
    schedule?: string;
    ifood_id?: string | null;
    neemo_id?: string | null;
  };
  table: {
    table_type: 'delivery' | 'table' | 'balcony';
    table_number: number;
  };
  sales_channel: SalesChannel;
  attendance_password: string;
  with_withdrawal: boolean;
  scheduled_to: string | null;
  accepted_at?: string | null;
  ready_at?: string | null;
  ifood_delivery_time?: string | null;
  is_turbo?: boolean;
  is_paid: boolean;
  total_delivery_price: number;
  delivery_tax: number;
  discount: number;
  buyer_order_count: number;
  buyer: {
    name: string;
    phone: string;
    has_observation?: boolean;
    observation?: string;
    delivery_address: {
      street: string;
      number: string;
      complement?: string;
      neighborhood: string;
      city: string;
      zip_code: string;
    };
  };
  brand: {
    id: number;
    name: string;
    fantasy_name: string;
  };
  motoboy?: {
    id: number;
    name: string;
    phone: string;
  } | null;
  intended_payment_method: string;
  user_change?: number;
  payments: OrderPayment[];
  items: OrderItem[];
  dispatchProofCount?: number;
  nfce_emitted?: boolean;
}

export interface Motoboy {
  id: number;
  name: string;
  phone: string;
  plate?: string;
  active: boolean;
  deliveriesToday: number;
  dailyRate: number;
  kmRate: number;
}

export interface Coupon {
  id: number;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  used: number;
  maxUses: number;
  active: boolean;
}

export interface DeliveryArea {
  id: number;
  neighborhood: string;
  city: string;
  fee: number;
  estimatedMinutes: number;
  active: boolean;
}

export interface MenuProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  promoPrice?: number;
  deliveryPrice?: number;
  pdvCode: string;
  available: boolean;
  availableInDelivery?: boolean;
  imageBg?: string;
  imageEmoji?: string;
}

export interface MenuCategory {
  id: number;
  name: string;
  available?: boolean;
  availableInDelivery?: boolean;
  imageBg?: string;
  imageEmoji?: string;
  products: MenuProduct[];
}

export interface RestaurantTable {
  id: number;
  number: number;
  kind: 'comanda' | 'mesa';
  seats: number;
  status: 'available' | 'busy' | 'closing';
  guests?: number;
  clientName?: string;
  total?: number;
  openedAt?: string;
  items?: { id: number; name: string; qty: number; price: number }[];
}

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();
const minsAhead = (m: number) => new Date(now + m * 60_000).toISOString();

export const INITIAL_MOTOBOYS: Motoboy[] = [
  { id: 1, name: 'Carlos Eduardo', phone: '(27) 99812-4431', plate: 'RTD-4A19', active: true, deliveriesToday: 11, dailyRate: 70, kmRate: 1.5 },
  { id: 2, name: 'Mateus Oliveira', phone: '(27) 99744-1028', plate: 'QRX-9B22', active: true, deliveriesToday: 8, dailyRate: 70, kmRate: 1.5 },
  { id: 3, name: 'Lucas Henrique', phone: '(27) 99901-8854', plate: 'PPZ-2C77', active: true, deliveriesToday: 5, dailyRate: 65, kmRate: 1.4 },
  { id: 4, name: 'Rafael Santos', phone: '(27) 99655-3320', plate: 'OVE-8E10', active: false, deliveriesToday: 0, dailyRate: 65, kmRate: 1.4 },
];

export const INITIAL_ORDERS: DeliveryOrder[] = [
  {
    session_id: 9401,
    basket: {
      id: 19001,
      basket_id: 142,
      order_status: 'pending',
      start_time: minsAgo(4),
      ifood_id: null,
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'TAKEAT',
    attendance_password: '142',
    with_withdrawal: false,
    scheduled_to: null,
    is_paid: true,
    total_delivery_price: 89.8,
    delivery_tax: 8.0,
    discount: 0,
    buyer_order_count: 7,
    buyer: {
      name: 'Mariana Costa',
      phone: '(27) 99834-1209',
      has_observation: true,
      observation: 'Interfone 302, não precisa tocar campainha.',
      delivery_address: {
        street: 'Av. Champagnat',
        number: '1045',
        complement: 'Ap 302',
        neighborhood: 'Praia da Costa',
        city: 'Vila Velha',
        zip_code: '29100-011',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'Pagamento Online (PIX)',
    payments: [{ id: 501, method: 'PIX Online', value: 89.8, createdAt: minsAgo(4) }],
    items: [
      {
        id: 1,
        name: 'Combo Smash Duplo Bacon',
        qty: 2,
        unitPrice: 36.9,
        obs: 'Sem cebola em 1 lanche',
        complements: [{ name: 'Molho Especial House', qty: 2, price: 4.0 }],
      },
      { id: 2, name: 'Refrigerante Lata 350ml', qty: 2, unitPrice: 7.0 },
    ],
  },
  {
    session_id: 9402,
    basket: {
      id: 19002,
      basket_id: 143,
      order_status: 'pending',
      start_time: minsAgo(2),
      ifood_id: 'ifood-8829104',
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'IFOOD',
    attendance_password: '143',
    with_withdrawal: false,
    scheduled_to: null,
    ifood_delivery_time: minsAhead(34),
    is_turbo: true,
    is_paid: true,
    total_delivery_price: 64.5,
    delivery_tax: 6.5,
    discount: 0,
    buyer_order_count: 1,
    buyer: {
      name: 'Gabriel Almeida',
      phone: '0800 710 4921 (ID: 8821)',
      delivery_address: {
        street: 'Rua Henrique Moscoso',
        number: '412',
        neighborhood: 'Centro',
        city: 'Vila Velha',
        zip_code: '29100-020',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'Pagamento Online iFood',
    payments: [{ id: 502, method: 'Pagamento Online iFood', value: 64.5, createdAt: minsAgo(2) }],
    items: [
      { id: 3, name: 'Marmita Executiva Parmegiana', qty: 1, unitPrice: 44.0 },
      { id: 4, name: 'Batata Rústica P', qty: 1, unitPrice: 14.0 },
    ],
  },
  {
    session_id: 9403,
    basket: {
      id: 19003,
      basket_id: 139,
      order_status: 'accepted',
      start_time: minsAgo(19),
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'TAKEAT',
    attendance_password: '139',
    with_withdrawal: true,
    scheduled_to: null,
    accepted_at: minsAgo(17),
    is_paid: false,
    total_delivery_price: 52.0,
    delivery_tax: 0,
    discount: 0,
    buyer_order_count: 4,
    buyer: {
      name: 'Fernanda Ribeiro',
      phone: '(27) 99612-7740',
      delivery_address: {
        street: 'Retirada no Balcão',
        number: '-',
        neighborhood: 'Itapoã',
        city: 'Vila Velha',
        zip_code: '29101-500',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'Cartão de Crédito na Retirada',
    payments: [],
    items: [
      { id: 5, name: 'Bowl Frango Grelhado Fit', qty: 1, unitPrice: 38.0 },
      { id: 6, name: 'Suco Natural Laranja 500ml', qty: 1, unitPrice: 14.0 },
    ],
  },
  {
    session_id: 9404,
    basket: {
      id: 19004,
      basket_id: 140,
      order_status: 'accepted',
      start_time: minsAgo(14),
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: '99FOOD',
    attendance_password: '140',
    with_withdrawal: false,
    scheduled_to: null,
    accepted_at: minsAgo(12),
    is_paid: true,
    total_delivery_price: 112.9,
    delivery_tax: 9.9,
    discount: 5.0,
    buyer_order_count: 2,
    buyer: {
      name: 'Thiago Mendonça',
      phone: '(27) 99923-5510',
      delivery_address: {
        street: 'Rua Fortaleza',
        number: '218',
        complement: 'Casa B',
        neighborhood: 'Itaparica',
        city: 'Vila Velha',
        zip_code: '29102-190',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'Pagamento Online (99 Food)',
    payments: [{ id: 503, method: 'Pagamento Online (99 Food)', value: 112.9, createdAt: minsAgo(14) }],
    items: [
      { id: 7, name: 'Kit Produção 4 Marmitas Tradicionais', qty: 1, unitPrice: 108.0 },
    ],
  },
  {
    session_id: 9405,
    basket: {
      id: 19005,
      basket_id: 136,
      order_status: 'ready',
      start_time: minsAgo(28),
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'TAKEAT',
    attendance_password: '136',
    with_withdrawal: false,
    scheduled_to: null,
    accepted_at: minsAgo(26),
    ready_at: minsAgo(5),
    is_paid: false,
    total_delivery_price: 78.0,
    delivery_tax: 7.0,
    discount: 0,
    buyer_order_count: 12,
    buyer: {
      name: 'Juliana Ferreira',
      phone: '(27) 99781-0092',
      delivery_address: {
        street: 'Rua São Paulo',
        number: '890',
        complement: 'Bloco 2, Ap 704',
        neighborhood: 'Praia de Itaparica',
        city: 'Vila Velha',
        zip_code: '29102-020',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'Dinheiro (Troco p/ R$ 100,00)',
    user_change: 100,
    payments: [],
    dispatchProofCount: 1,
    items: [
      { id: 8, name: 'Lasanha Bolonhesa Artesanal 600g', qty: 1, unitPrice: 54.0 },
      { id: 9, name: 'Coca-Cola 1L', qty: 1, unitPrice: 17.0 },
    ],
  },
  {
    session_id: 9406,
    basket: {
      id: 19006,
      basket_id: 134,
      order_status: 'ongoing',
      start_time: minsAgo(39),
      ifood_id: 'ifood-8828950',
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'IFOOD',
    attendance_password: '134',
    with_withdrawal: false,
    scheduled_to: null,
    accepted_at: minsAgo(37),
    ready_at: minsAgo(15),
    ifood_delivery_time: minsAhead(11),
    is_paid: true,
    total_delivery_price: 94.0,
    delivery_tax: 8.0,
    discount: 0,
    buyer_order_count: 3,
    buyer: {
      name: 'Bruno Vasconcelos',
      phone: '0800 710 4921 (ID: 3412)',
      delivery_address: {
        street: 'Av. Estudante José Júlio de Souza',
        number: '1520',
        neighborhood: 'Coqueiral de Itaparica',
        city: 'Vila Velha',
        zip_code: '29102-010',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    motoboy: { id: 1, name: 'Carlos Eduardo', phone: '(27) 99812-4431' },
    intended_payment_method: 'Pagamento Online iFood',
    payments: [{ id: 504, method: 'Pagamento Online iFood', value: 94.0, createdAt: minsAgo(39) }],
    dispatchProofCount: 2,
    items: [
      { id: 10, name: 'Combo Família House 190', qty: 1, unitPrice: 86.0 },
    ],
  },
  {
    session_id: 9407,
    basket: {
      id: 19007,
      basket_id: 129,
      order_status: 'delivered',
      start_time: minsAgo(75),
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'TAKEAT',
    attendance_password: '129',
    with_withdrawal: false,
    scheduled_to: null,
    accepted_at: minsAgo(72),
    ready_at: minsAgo(48),
    is_paid: true,
    nfce_emitted: true,
    total_delivery_price: 49.9,
    delivery_tax: 6.0,
    discount: 0,
    buyer_order_count: 9,
    buyer: {
      name: 'Camila Nogueira',
      phone: '(27) 99511-6204',
      delivery_address: {
        street: 'Rua Santa Catarina',
        number: '78',
        neighborhood: 'Glória',
        city: 'Vila Velha',
        zip_code: '29122-140',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    motoboy: { id: 2, name: 'Mateus Oliveira', phone: '(27) 99744-1028' },
    intended_payment_method: 'Cartão Débito (Maquininha)',
    payments: [{ id: 505, method: 'Débito', value: 49.9, createdAt: minsAgo(45) }],
    items: [
      { id: 11, name: 'Strogonoff de Carne 450g', qty: 1, unitPrice: 43.9 },
    ],
  },
  {
    session_id: 9408,
    basket: {
      id: 19008,
      basket_id: 144,
      order_status: 'accepted',
      start_time: minsAgo(45),
      schedule: 'Hoje 19:30 - 20:00',
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'TAKEAT',
    attendance_password: '144',
    with_withdrawal: false,
    scheduled_to: minsAhead(360),
    accepted_at: minsAgo(40),
    is_paid: true,
    total_delivery_price: 158.0,
    delivery_tax: 8.0,
    discount: 10.0,
    buyer_order_count: 5,
    buyer: {
      name: 'Patrícia Lemos',
      phone: '(27) 99988-1122',
      delivery_address: {
        street: 'Rua Inácio Higino',
        number: '610',
        neighborhood: 'Praia da Costa',
        city: 'Vila Velha',
        zip_code: '29101-430',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'PIX Online',
    payments: [{ id: 506, method: 'PIX Online', value: 158.0, createdAt: minsAgo(45) }],
    items: [
      { id: 12, name: 'Kit 6 Refeições Executivas', qty: 1, unitPrice: 160.0 },
    ],
  },
  {
    session_id: 9409,
    basket: {
      id: 19009,
      basket_id: 121,
      order_status: 'canceled',
      start_time: minsAgo(110),
      canceled_at: minsAgo(102),
    },
    table: { table_type: 'delivery', table_number: 0 },
    sales_channel: 'NEEMO',
    attendance_password: '121',
    with_withdrawal: false,
    scheduled_to: null,
    is_paid: false,
    total_delivery_price: 42.0,
    delivery_tax: 6.0,
    discount: 0,
    buyer_order_count: 1,
    buyer: {
      name: 'Eduardo Lima',
      phone: '(27) 99204-8899',
      delivery_address: {
        street: 'Av. Carlos Lindenberg',
        number: '2200',
        neighborhood: 'Cobilândia',
        city: 'Vila Velha',
        zip_code: '29111-100',
      },
    },
    brand: { id: 1, name: 'centraldeproducaohouse190', fantasy_name: 'Central de Produção House 190' },
    intended_payment_method: 'Dinheiro',
    payments: [],
    items: [
      { id: 13, name: 'Marmita Frango Grelhado', qty: 1, unitPrice: 36.0 },
    ],
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  { id: 1, code: 'HOUSE10', type: 'percent', value: 10, minOrder: 45, used: 42, maxUses: 100, active: true },
  { id: 2, code: 'FRETEGRATIS', type: 'fixed', value: 8, minOrder: 70, used: 19, maxUses: 50, active: true },
  { id: 3, code: 'BEMVINDO15', type: 'percent', value: 15, minOrder: 60, used: 100, maxUses: 100, active: false },
];

export const INITIAL_AREAS: DeliveryArea[] = [
  { id: 1, neighborhood: 'Praia da Costa', city: 'Vila Velha', fee: 7.0, estimatedMinutes: 30, active: true },
  { id: 2, neighborhood: 'Itapoã', city: 'Vila Velha', fee: 7.0, estimatedMinutes: 30, active: true },
  { id: 3, neighborhood: 'Praia de Itaparica', city: 'Vila Velha', fee: 8.5, estimatedMinutes: 35, active: true },
  { id: 4, neighborhood: 'Centro', city: 'Vila Velha', fee: 6.5, estimatedMinutes: 25, active: true },
  { id: 5, neighborhood: 'Glória', city: 'Vila Velha', fee: 6.0, estimatedMinutes: 25, active: true },
  { id: 6, neighborhood: 'Coqueiral de Itaparica', city: 'Vila Velha', fee: 10.0, estimatedMinutes: 40, active: true },
];

export const INITIAL_MENU: MenuCategory[] = [
  {
    id: 1,
    name: 'Novidades 🔥',
    available: true,
    availableInDelivery: true,
    imageBg: 'linear-gradient(135deg, #ff7d24 0%, #c8131b 100%)',
    imageEmoji: '🔥',
    products: [
      { id: 101, name: 'Marmita Executiva Parmegiana', description: 'Filé à parmegiana com arroz branco e purê de batata', price: 44.0, deliveryPrice: 46.0, pdvCode: 'EXEC-001', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #fceabb 0%, #f8b500 100%)', imageEmoji: '🍛' },
      { id: 102, name: 'Strogonoff de Carne 450g', description: 'Acompanha arroz soltinho e batata palha crocante', price: 43.9, deliveryPrice: 45.9, pdvCode: 'EXEC-002', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', imageEmoji: '🍲' },
      { id: 103, name: 'Bowl Frango Grelhado Fit', description: 'Mix de folhas, arroz integral, frango em cubos e legumes', price: 38.0, deliveryPrice: 39.9, pdvCode: 'FIT-001', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)', imageEmoji: '🥗' },
    ],
  },
  {
    id: 2,
    name: 'Burgers Artesanais',
    available: true,
    availableInDelivery: true,
    imageBg: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    imageEmoji: '🍔',
    products: [
      { id: 201, name: 'Combo Smash Duplo Bacon', description: '2 blends 90g, cheddar duplo, bacon crocante + batata P', price: 36.9, deliveryPrice: 38.9, pdvCode: 'BRG-001', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', imageEmoji: '🍔' },
      { id: 202, name: 'Classic House Salad', description: 'Blend 160g, queijo prato, alface americana, tomate e molho', price: 32.0, deliveryPrice: 34.0, pdvCode: 'BRG-002', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)', imageEmoji: '🥪' },
    ],
  },
  {
    id: 3,
    name: 'Kits Produção',
    available: true,
    availableInDelivery: true,
    imageBg: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    imageEmoji: '🍱',
    products: [
      { id: 301, name: 'Kit Produção 4 Marmitas Tradicionais', description: 'Escolha 4 sabores do dia com desconto especial', price: 108.0, deliveryPrice: 108.0, pdvCode: 'KIT-004', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', imageEmoji: '🍱' },
      { id: 302, name: 'Combo Família House 190', description: '4 burgers + 2 batatas G + 1 refrigerante 2L', price: 86.0, deliveryPrice: 89.0, pdvCode: 'KIT-010', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', imageEmoji: '🍟' },
    ],
  },
  {
    id: 4,
    name: 'Bebidas',
    available: true,
    availableInDelivery: true,
    imageBg: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    imageEmoji: '🥤',
    products: [
      { id: 401, name: 'Refrigerante Lata 350ml', description: 'Coca-Cola, Guaraná Antarctica ou Fanta', price: 7.0, deliveryPrice: 7.0, pdvCode: 'BEB-001', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)', imageEmoji: '🥤' },
      { id: 402, name: 'Suco Natural Laranja 500ml', description: 'Espremido na hora, sem adição de açúcar', price: 14.0, deliveryPrice: 14.0, pdvCode: 'BEB-002', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', imageEmoji: '🍊' },
      { id: 403, name: 'Coca-Cola 1L', description: 'Garrafa gelada 1 litro', price: 17.0, deliveryPrice: 17.0, pdvCode: 'BEB-003', available: true, availableInDelivery: true, imageBg: 'linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)', imageEmoji: '🍾' },
    ],
  },
];

export const INITIAL_TABLES: RestaurantTable[] = [
  ...Array.from({ length: 35 }, (_, idx): RestaurantTable => {
    const num = idx + 1;
    if (num === 1) {
      return {
        id: num,
        number: num,
        kind: 'comanda',
        seats: 4,
        guests: 1,
        status: 'busy',
        clientName: 'Mesa 1 - Cliente',
        total: 24.17,
        openedAt: minsAgo(45),
        items: [{ id: 103, name: 'Bowl Frango Grelhado Fit', qty: 1, price: 24.17 }],
      };
    }
    return {
      id: num,
      number: num,
      kind: 'comanda',
      seats: 4,
      status: 'available',
      items: [],
    };
  }),
  ...Array.from({ length: 10 }, (_, idx): RestaurantTable => {
    const num = idx + 1;
    if (num === 3) {
      return {
        id: 100 + num,
        number: num,
        kind: 'mesa',
        seats: 4,
        guests: 3,
        status: 'busy',
        clientName: 'Família Silva',
        total: 148.5,
        openedAt: minsAgo(32),
        items: [
          { id: 201, name: 'Combo Smash Duplo Bacon', qty: 3, price: 36.9 },
          { id: 401, name: 'Refrigerante Lata 350ml', qty: 3, price: 7.0 },
        ],
      };
    }
    return {
      id: 100 + num,
      number: num,
      kind: 'mesa',
      seats: 4,
      status: 'available',
      items: [],
    };
  }),
];
