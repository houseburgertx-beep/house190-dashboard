import React, { useState } from 'react';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { DeliveryOrder } from '../../data/mockData';
import { useDashboardStore } from '../../store/useDashboardStore';
import { CloseIcon, SearchIcon } from '../icons/TakeatIcons';
import { Button, Checkbox, Modal, SearchInput } from '../ui/Primitives';

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  height: 76vh;
  max-height: 680px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    height: auto;
    max-height: 85vh;
  }
`;

const CatalogPane = styled.div`
  padding: 16px 20px;
  border-right: 1px solid #ededed;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
`;

const CartPane = styled.form`
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
`;

const CategoryStrip = styled.div`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 6px;
  &::-webkit-scrollbar {
    height: 4px;
  }
`;

const CatBubble = styled.button<{ $active: boolean }>`
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 72px;
  flex-shrink: 0;
  cursor: pointer;

  .ring {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    border: 2px solid ${({ $active }) => ($active ? '#ff7d24' : '#ededed')};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
  }

  span {
    font-size: 11px;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    color: #222222;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(122px, 1fr));
  gap: 10px;
`;

const ProductCard = styled.button`
  border: 1px solid #ededed;
  border-radius: 10px;
  padding: 8px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  text-align: center;

  &:hover {
    border-color: #c8131b;
  }
`;

export const NewOrderModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { menu, user, createOrder } = useDashboardStore();
  const [prodQuery, setProdQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState(menu[0]?.id || 1);
  const [applyDiscount, setApplyDiscount] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [withWithdrawal, setWithWithdrawal] = useState(false);
  const [chargeDeliveryFee, setChargeDeliveryFee] = useState(true);
  const [isScheduled, setIsScheduled] = useState(false);
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([]);

  const activeCategory = menu.find((c) => c.id === selectedCat) || menu[0];
  const visibleProducts = (activeCategory?.products || []).filter((p) =>
    p.name.toLowerCase().includes(prodQuery.toLowerCase())
  );

  const addItem = (p: { id: number; name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const deliveryFee = !withWithdrawal && chargeDeliveryFee ? 7.0 : 0;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || cart.length === 0) {
      toast.error('Informe o cliente e adicione ao menos 1 produto.');
      return;
    }
    const id = Math.floor(19100 + Math.random() * 800);
    const pwd = String(Math.floor(145 + Math.random() * 100));
    const order: DeliveryOrder = {
      session_id: id,
      basket: {
        id,
        basket_id: Number(pwd),
        order_status: user.auto_accept ? 'accepted' : 'pending',
        start_time: new Date().toISOString(),
        schedule: isScheduled ? 'Hoje 19:30 - 20:00' : undefined,
      },
      table: { table_type: 'delivery', table_number: 0 },
      sales_channel: 'TAKEAT',
      attendance_password: pwd,
      with_withdrawal: withWithdrawal,
      scheduled_to: isScheduled ? new Date(Date.now() + 3_600_000).toISOString() : null,
      accepted_at: user.auto_accept ? new Date().toISOString() : null,
      is_paid: false,
      total_delivery_price: total,
      delivery_tax: deliveryFee,
      discount: 0,
      buyer_order_count: 1,
      buyer: {
        name: buyerName,
        phone: '(27) 99999-0000',
        delivery_address: {
          street: withWithdrawal ? 'Retirada no Balcão' : 'Av. Champagnat',
          number: withWithdrawal ? '-' : '190',
          neighborhood: 'Praia da Costa',
          city: 'Vila Velha',
          zip_code: '29100-011',
        },
      },
      brand: { id: 1, name: user.name, fantasy_name: user.fantasy_name },
      intended_payment_method: 'PIX / Maquininha na entrega',
      payments: [],
      items: cart.map((c) => ({ id: c.id, name: c.name, qty: c.qty, unitPrice: c.price })),
    };
    createOrder(order);
    toast.success('Pedido feito com sucesso');
    setBuyerName('');
    setCart([]);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} width="1080px">
      <TwoCol>
        <CatalogPane>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 280 }}>
              <SearchInput
                placeholder="Buscar produto"
                iconLeft={<SearchIcon size={18} style={{ color: '#c8131b' }} />}
                value={prodQuery}
                onChange={(e) => setProdQuery(e.target.value)}
                onClear={() => setProdQuery('')}
                style={{ borderColor: '#c8131b' }}
              />
            </div>
            <Button variant="text" size="small" icon={<CloseIcon size={18} />} onClick={onClose} />
          </div>

          <div
            style={{
              width: 'fit-content',
              border: '1px solid #c6c6c6',
              borderRadius: 10,
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#222' }}>{user.fantasy_name}</div>
              <div style={{ fontSize: 11, color: '#7a7a7a' }}>{user.name}</div>
            </div>
            <span style={{ fontSize: 12, color: '#545454' }}>ver todas ⌄</span>
          </div>

          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#222', marginBottom: 8 }}>Categorias</div>
            <CategoryStrip>
              {menu.map((cat) => (
                <CatBubble
                  key={cat.id}
                  type="button"
                  $active={selectedCat === cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                >
                  <div className="ring" style={{ background: cat.imageBg }}>
                    {cat.imageEmoji}
                  </div>
                  <span>{cat.name}</span>
                </CatBubble>
              ))}
            </CategoryStrip>
          </div>

          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#222', marginBottom: 8 }}>
              {activeCategory?.name}
            </div>
            <ProductsGrid>
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} type="button" onClick={() => addItem(p)}>
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '1 / 1',
                      borderRadius: 8,
                      background: p.imageBg || '#f6f6f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 36,
                    }}
                  >
                    {p.imageEmoji || '🍽️'}
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#222', lineHeight: '15px' }}>
                    {p.name}
                  </span>
                  <span style={{ fontSize: 12, color: '#545454' }}>
                    R$ {(p.deliveryPrice ?? p.price).toFixed(2).replace('.', ',')}
                  </span>
                </ProductCard>
              ))}
            </ProductsGrid>
          </div>
        </CatalogPane>

        <CartPane onSubmit={handleSubmit}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, color: '#222' }}>Delivery</h2>
            <strong style={{ fontSize: 18, color: '#222' }}>Carrinho</strong>
          </div>

          <Checkbox
            label="Aplicar desconto"
            checked={applyDiscount}
            onChange={() => setApplyDiscount((v) => !v)}
            accentColor="#222222"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, borderBottom: '1px solid #ededed', paddingBottom: 10 }}>
            <strong style={{ fontSize: 14, color: '#222' }}>Carrinho</strong>
            {cart.length === 0 ? (
              <span style={{ fontSize: 13, color: '#545454' }}>Sem itens no carrinho</span>
            ) : (
              cart.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>
                    {item.qty}x {item.name}
                  </span>
                  <strong>R$ {(item.qty * item.price).toFixed(2).replace('.', ',')}</strong>
                </div>
              ))
            )}
            <div style={{ fontSize: 13, color: '#222', marginTop: 4 }}>
              <strong>- Subtotal:</strong> R$ {subtotal.toFixed(2)}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: 14, color: '#222' }}>Informações do cliente</strong>
            <input
              placeholder="Buscar por nome ou telefone"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              style={inputStyle}
            />

            <strong style={{ fontSize: 14, color: '#222', marginTop: 4 }}>Data de nascimento</strong>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                placeholder="dd/mm/aaaa"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                style={{ ...inputStyle, flex: 1 }}
              />
              <Button
                type="button"
                disabled
                style={{ background: '#cccccc', color: '#ffffff', minWidth: 100 }}
              >
                Resgatar R$ 0
              </Button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
            <Checkbox
              label="Retirada"
              checked={withWithdrawal}
              onChange={() => setWithWithdrawal((v) => !v)}
              accentColor="#2ec9b7"
            />
            <Checkbox
              label="Cobrar taxa de entrega"
              checked={chargeDeliveryFee}
              onChange={() => setChargeDeliveryFee((v) => !v)}
              accentColor="#2ec9b7"
            />
            <Checkbox
              label="Agendado"
              checked={isScheduled}
              onChange={() => setIsScheduled((v) => !v)}
              accentColor="#2ec9b7"
            />
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700 }}>
              <span>Total</span>
              <span>R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <Button type="submit" size="large" color="green" style={{ width: '100%' }}>
              Confirmar Pedido
            </Button>
          </div>
        </CartPane>
      </TwoCol>
    </Modal>
  );
};

const inputStyle: React.CSSProperties = {
  height: 40,
  borderRadius: 8,
  border: '1px solid #c6c6c6',
  padding: '0 12px',
  fontSize: 13,
  width: '100%',
};
