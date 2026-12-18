import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { RestaurantTable } from '../../data/mockData';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  ChevronDownIcon,
  ClockIcon,
  EditIcon,
  EyeIcon,
  MotoIcon,
  PlayCircleIcon,
  PlusIcon,
  PrinterIcon,
  SearchIcon,
  SettingsGearIcon,
  StoreBagIcon,
  UserCircleIcon,
} from '../../components/icons/TakeatIcons';
import { ProductModal } from '../../components/menu/ProductModal';
import { Button, SearchInput, Switch, TakeatTabs, UnderlineTabs } from '../../components/ui/Primitives';

// ===== SCREENSHOT 4 & 5: /operation (/op/tables) =====
const OpShell = styled.div`
  width: 100%;
  height: calc(100vh - 48px);
  display: grid;
  grid-template-columns: 1fr 356px;
  gap: 12px;
  padding: 12px;
  background: #f6f6f6;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const OpLeftCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  overflow: hidden;
`;

const OpRightCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  overflow: hidden;
`;

const ComandasGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
  overflow-y: auto;
  flex: 1;
  align-content: start;
  padding-right: 4px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const TableTile = styled.button<{ $busy: boolean }>`
  border-radius: 8px;
  border: 1px solid ${({ $busy }) => ($busy ? '#d89624' : '#2ec9b7')};
  background: ${({ $busy }) => ($busy ? '#fff8eb' : '#ebfaf8')};
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 92px;
  cursor: pointer;
  text-align: left;
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  }
`;

const TableTileHeader = styled.div<{ $busy: boolean }>`
  width: 100%;
  background: ${({ $busy }) => ($busy ? '#d89624' : '#139a85')};
  color: #ffffff;
  padding: 4px 10px;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const TableTileBody = styled.div<{ $busy: boolean }>`
  flex: 1;
  width: 100%;
  padding: 6px 10px;
  display: flex;
  flex-direction: column;
  justify-content: ${({ $busy }) => ($busy ? 'space-between' : 'center')};
  align-items: ${({ $busy }) => ($busy ? 'flex-start' : 'center')};
`;

const CategoryStrip = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding: 4px 2px 8px;
  border-bottom: 1px solid #ededed;
  &::-webkit-scrollbar {
    height: 4px;
  }
`;

const CategoryCircleItem = styled.button<{ $active: boolean }>`
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  width: 78px;
  flex-shrink: 0;

  .thumb {
    width: 62px;
    height: 62px;
    border-radius: 50%;
    border: 2px solid ${({ $active }) => ($active ? '#c8131b' : '#ededed')};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
  }

  span {
    font-size: 11px;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    color: ${({ $active }) => ($active ? '#c8131b' : '#222222')};
    text-align: center;
    line-height: 14px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const PosProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
  gap: 12px;
`;

const PosProductCard = styled.button`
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

export const OperationPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    tables,
    closedTables,
    orders,
    menu,
    user,
    addItemsToTable,
    closeTable,
  } = useDashboardStore();

  const [tableSearch, setTableSearch] = useState('');
  const [showComandas, setShowComandas] = useState(true);
  const [showMesas, setShowMesas] = useState(true);
  const [rightTab, setRightTab] = useState(0);
  const [salesTabsOn, setSalesTabsOn] = useState(true);

  const [activeTableId, setActiveTableId] = useState<number | null>(null);
  const [prodSearch, setProdSearch] = useState('');
  const [showPhotos, setShowPhotos] = useState(true);
  const [selectedCatId, setSelectedCatId] = useState(menu[0]?.id || 1);
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([]);
  const [tableLocNote, setTableLocNote] = useState('');

  const activeTable: RestaurantTable | undefined = tables.find((t) => t.id === activeTableId);

  const filteredTables = tables.filter((t) => {
    if (t.kind === 'comanda' && !showComandas) return false;
    if (t.kind === 'mesa' && !showMesas) return false;
    if (!tableSearch.trim()) return true;
    const label = `${t.kind === 'comanda' ? 'comanda' : 'mesa'} ${t.number}`;
    return label.includes(tableSearch.toLowerCase()) || String(t.number).includes(tableSearch);
  });

  const fmtTime = (iso?: string) => {
    if (!iso) return '18h53';
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, '0')}h${String(d.getMinutes()).padStart(2, '0')}`;
  };

  // === SCREENSHOT 4: INSIDE A COMANDA / MESA ===
  if (activeTable) {
    const activeCat = menu.find((c) => c.id === selectedCatId) || menu[0];
    const filteredProducts = (activeCat?.products || []).filter((p) =>
      p.name.toLowerCase().includes(prodSearch.toLowerCase())
    );
    const cartTotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

    return (
      <OpShell>
        <OpLeftCard>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              <Button
                variant="outlined"
                size="medium"
                onClick={() => {
                  setActiveTableId(null);
                  setCart([]);
                }}
              >
                ← Voltar
              </Button>
              <div style={{ width: 260 }}>
                <SearchInput
                  placeholder="Buscar produto"
                  iconLeft={<SearchIcon size={18} />}
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  onClear={() => setProdSearch('')}
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Switch checked={showPhotos} onChange={() => setShowPhotos((v) => !v)} />
              <span style={{ fontSize: 13, fontWeight: 500, color: '#222' }}>Exibir fotos</span>
            </div>
          </div>

          <CategoryStrip>
            {menu.map((cat) => (
              <CategoryCircleItem
                key={cat.id}
                type="button"
                $active={selectedCatId === cat.id}
                onClick={() => setSelectedCatId(cat.id)}
              >
                <div className="thumb" style={{ background: cat.imageBg }}>
                  {cat.imageEmoji}
                </div>
                <span>{cat.name}</span>
              </CategoryCircleItem>
            ))}
          </CategoryStrip>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong style={{ fontSize: 15, color: '#222' }}>
              {activeCat?.name.toUpperCase()}
            </strong>

            <PosProductsGrid>
              {filteredProducts.map((p) => (
                <PosProductCard
                  key={p.id}
                  type="button"
                  onClick={() =>
                    setCart((prev) => {
                      const ex = prev.find((i) => i.id === p.id);
                      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
                      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }];
                    })
                  }
                >
                  {showPhotos && (
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        borderRadius: 8,
                        background: p.imageBg || '#f6f6f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 38,
                      }}
                    >
                      {p.imageEmoji || '🍽️'}
                    </div>
                  )}
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#222', lineHeight: '16px' }}>
                    {p.name}
                  </span>
                  <span style={{ fontSize: 12, color: '#545454' }}>
                    R$ {p.price.toFixed(2).replace('.', ',')}
                  </span>
                </PosProductCard>
              ))}
            </PosProductsGrid>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => {
              addItemsToTable(activeTable.id, cart, tableLocNote || undefined);
              setCart([]);
              toast.success('Pedido lançado na comanda!');
            }}
            style={{
              width: '100%',
              height: 44,
              borderRadius: 8,
              border: 'none',
              background: cart.length > 0 ? '#2ec9b7' : '#ededed',
              color: cart.length > 0 ? '#ffffff' : '#9a9a9a',
              fontWeight: 600,
              fontSize: 14,
              cursor: cart.length > 0 ? 'pointer' : 'default',
            }}
          >
            {cart.length > 0
              ? `Fazer pedido · R$ ${cartTotal.toFixed(2).replace('.', ',')}`
              : 'Fazer pedido'}
          </button>
        </OpLeftCard>

        <OpRightCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, borderBottom: '1px solid #ededed', paddingBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <strong style={{ fontSize: 16, color: '#222' }}>
                {activeTable.kind === 'comanda' ? 'Comanda' : 'Mesa'} {activeTable.number}
              </strong>
              <EditIcon size={15} style={{ color: '#222', cursor: 'pointer' }} />
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <Button variant="outlined" size="small" style={{ borderColor: '#c6c6c6', color: '#545454' }}>
                Transferir
              </Button>
              <Button
                variant="outlined"
                size="small"
                icon={<PrinterIcon size={14} />}
                style={{ borderColor: '#c6c6c6', color: '#545454' }}
                onClick={() => toast.success('Comanda enviada para impressão')}
              >
                Imprimir
              </Button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#222' }}>Pedir para</span>
            <span style={{ fontSize: 12, color: '#7a7a7a' }}>{activeTable.guests || 0} clientes</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}>
              <UserCircleIcon size={18} /> Mesa
            </span>
            <Button variant="outlined" size="small" icon={<PlusIcon size={14} />}>
              Adicionar cliente
            </Button>
          </div>

          <input
            placeholder="Nº da mesa ou local"
            value={tableLocNote}
            onChange={(e) => setTableLocNote(e.target.value)}
            style={{ height: 38, borderRadius: 8, border: '1px solid #7a7a7a', padding: '0 10px', fontSize: 13 }}
          />

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <strong style={{ fontSize: 13, color: '#222' }}>Carrinho</strong>
              {cart.length === 0 ? (
                <div style={{ fontSize: 12, color: '#7a7a7a', marginTop: 4 }}>Sem itens no carrinho</div>
              ) : (
                cart.map((c) => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 4 }}>
                    <span>{c.qty}x {c.name}</span>
                    <strong>R$ {(c.qty * c.price).toFixed(2).replace('.', ',')}</strong>
                  </div>
                ))
              )}
            </div>

            <div style={{ borderTop: '1px solid #ededed', paddingTop: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 13, color: '#222' }}>Histórico de pedidos</strong>
                <button
                  type="button"
                  style={{ border: '1px solid #ededed', borderRadius: 6, background: '#f6f6f6', padding: '3px 8px', fontSize: 11, color: '#7a7a7a' }}
                >
                  Cancelar itens
                </button>
              </div>
              {(!activeTable.items || activeTable.items.length === 0) ? (
                <div style={{ fontSize: 12, color: '#7a7a7a', marginTop: 4 }}>Mesa sem pedidos</div>
              ) : (
                activeTable.items.map((it) => (
                  <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 6 }}>
                    <span>{it.qty}x {it.name}</span>
                    <strong>R$ {(it.qty * it.price).toFixed(2).replace('.', ',')}</strong>
                  </div>
                ))
              )}
            </div>

            <div style={{ borderTop: '1px solid #ededed', paddingTop: 8 }}>
              <strong style={{ fontSize: 13, color: '#222' }}>Contas individuais fechadas</strong>
              <div style={{ fontSize: 12, color: '#7a7a7a', marginTop: 4 }}>Nenhuma conta fechada</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, paddingTop: 10, borderTop: '1px solid #ededed' }}>
            <Button
              variant="outlined"
              disabled={!activeTable.items?.length}
              style={{ width: '100%', padding: '0 8px', fontSize: 12 }}
              onClick={() => {
                closeTable(activeTable.id);
                setActiveTableId(null);
                toast.success('Conta fechada com sucesso!');
              }}
            >
              Fechar conta
            </Button>
            <Button
              color="green"
              disabled={!activeTable.items?.length}
              style={{ width: '100%', padding: '0 8px', fontSize: 12 }}
              onClick={() => toast.success('Pagamento registrado na comanda!')}
            >
              Adicionar pagamento
            </Button>
          </div>
        </OpRightCard>
      </OpShell>
    );
  }

  // === SCREENSHOT 5: /operation /op/tables ===
  return (
    <OpShell>
      <OpLeftCard>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ width: 230 }}>
            <SearchInput
              placeholder="Buscar mesa | F1"
              iconLeft={<SearchIcon size={18} />}
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              onClear={() => setTableSearch('')}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <Button
              variant="tonal"
              style={{ background: '#f6f6f6', color: '#7a7a7a', border: '1px solid #ededed' }}
              onClick={() => toast('Selecione 2 comandas ocupadas para unir')}
            >
              Unir comandas
            </Button>
            <Button
              variant="outlined"
              icon={<MotoIcon size={16} />}
              onClick={() => navigate(`/delivery/orders?name=${user.name}`)}
            >
              Pedir como delivery
            </Button>
            <Button
              color="red"
              icon={<StoreBagIcon size={16} />}
              onClick={() => toast.success('Modo Balcão selecionado')}
            >
              Modo Balcão
            </Button>
          </div>
        </div>

        <ComandasGrid>
          {filteredTables.map((t) => {
            const busy = t.status !== 'available';
            return (
              <TableTile key={t.id} type="button" $busy={busy} onClick={() => setActiveTableId(t.id)}>
                <TableTileHeader $busy={busy}>
                  <span>{t.kind === 'comanda' ? 'Comanda' : 'Mesa'} {t.number}</span>
                  {busy && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11 }}>
                      <UserCircleIcon size={13} /> {t.guests || 1}
                    </span>
                  )}
                </TableTileHeader>

                <TableTileBody $busy={busy}>
                  {busy ? (
                    <>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#222' }}>Em andamento</span>
                      <span
                        title={user.fantasy_name}
                        style={{
                          fontSize: 11,
                          color: '#d89624',
                          maxWidth: '100%',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {user.fantasy_name}
                      </span>
                      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                        <strong style={{ fontSize: 12, color: '#222' }}>
                          R$ {(t.total || 0).toFixed(2).replace('.', ',')}
                        </strong>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 3,
                            background: '#d89624',
                            color: '#fff',
                            fontSize: 10,
                            fontWeight: 600,
                            padding: '1px 6px',
                            borderRadius: 999,
                          }}
                        >
                          <ClockIcon size={10} /> {fmtTime(t.openedAt)}
                        </span>
                      </div>
                    </>
                  ) : (
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#139a85' }}>Livre</span>
                  )}
                </TableTileBody>
              </TableTile>
            );
          })}
        </ComandasGrid>

        <div style={{ borderTop: '1px solid #ededed', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <SettingsGearIcon size={18} style={{ color: '#545454' }} />
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500, color: '#222' }}>
              <Switch checked={showComandas} onChange={() => setShowComandas((v) => !v)} />
              Exibir comandas
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500, color: '#222' }}>
              <Switch checked={showMesas} onChange={() => setShowMesas((v) => !v)} />
              Exibir mesas
            </label>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="outlined" size="medium" icon={<PlayCircleIcon size={16} />}>
              Plantões
            </Button>
            <Button
              variant="outlined"
              size="medium"
              onClick={() => {
                if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
                else document.exitFullscreen?.();
              }}
            >
              Tela cheia
            </Button>
          </div>
        </div>
      </OpLeftCard>

      <OpRightCard>
        <div style={{ borderBottom: '1px solid #ededed', paddingBottom: 4 }}>
          <UnderlineTabs tabs={['Fechadas', 'Pedidos', 'Caixa']} selected={rightTab} onChangeTab={setRightTab} />
        </div>

        {rightTab === 0 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#222' }}>
                  0,00 <span style={{ color: '#ffb32f' }}>☆☆☆☆☆</span> | 0 Avaliações
                </div>
                <div style={{ fontSize: 11, color: '#7a7a7a' }}>Últimas 12 horas</div>
              </div>
              <EyeIcon size={18} style={{ color: '#d89624' }} />
            </div>

            {closedTables.length === 0 ? (
              <span style={{ fontSize: 13, color: '#545454', textAlign: 'center', marginTop: 12 }}>
                Nenhuma comanda fechada nas últimas 12 horas
              </span>
            ) : (
              closedTables.map((ct) => (
                <div key={ct.id} style={{ padding: 10, borderRadius: 8, border: '1px solid #ededed', display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: 13 }}>{ct.label}</strong>
                  <strong style={{ fontSize: 13, color: '#139a85' }}>R$ {ct.total.toFixed(2).replace('.', ',')}</strong>
                </div>
              ))
            )}
          </div>
        )}

        {rightTab === 1 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
            {orders.slice(0, 6).map((o) => (
              <div key={o.basket.id} style={{ padding: 10, borderRadius: 8, border: '1px solid #ededed' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <strong>#{o.attendance_password}</strong>
                  <strong>R$ {o.total_delivery_price.toFixed(2).replace('.', ',')}</strong>
                </div>
                <div style={{ fontSize: 12, color: '#545454' }}>{o.buyer.name}</div>
              </div>
            ))}
          </div>
        )}

        {rightTab === 2 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ padding: 12, borderRadius: 8, background: '#ebfaf8', color: '#0f635a', fontSize: 13, fontWeight: 600 }}>
              Caixa Aberto — Operador {user.operatorName}
            </div>
            <div style={{ fontSize: 13, color: '#545454' }}>
              Total Delivery hoje: <strong>R$ 588,10</strong>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid #ededed', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500, color: '#222' }}>
            <Switch checked={salesTabsOn} onChange={() => setSalesTabsOn((v) => !v)} />
            Abas de vendas
          </label>
          <button
            type="button"
            onClick={() => navigate(`/fiscal/issued?name=${user.name}`)}
            style={{ border: 'none', background: 'transparent', color: '#c8131b', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
          >
            Notas Emitidas
          </button>
        </div>
      </OpRightCard>
    </OpShell>
  );
};

// ===== SCREENSHOT 1 + MENU MANAGEMENT (/register/menu) =====
export const MenuPage: React.FC = () => {
  const { menu, toggleProductAvailability, toggleProductDelivery } = useDashboardStore();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState('');
  const [expandedIds, setExpandedIds] = useState<number[]>(menu.map((m) => m.id));
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingCatId, setEditingCatId] = useState<number>(menu[0]?.id || 1);

  const toggleExpand = (id: number) =>
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ width: 260 }}>
          <SearchInput
            placeholder="Pesquisar produtos ou categorias..."
            iconLeft={<SearchIcon size={18} />}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onClear={() => setQ('')}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            size="large"
            icon={<PlusIcon size={18} />}
            onClick={() => {
              setEditingCatId(menu[0]?.id || 1);
              setProductModalOpen(true);
            }}
          >
            Adicionar Produto
          </Button>
        </div>
      </div>

      <TakeatTabs tabs={['Produtos', 'Complementos']} selected={tab} onChangeTab={setTab} />

      <div style={{ background: '#fff', borderRadius: '0 12px 12px 12px', padding: 20, boxShadow: '0 1px 2px rgba(0,0,0,0.12)', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {tab === 0 ? (
          menu.map((cat) => {
            const isOpen = expandedIds.includes(cat.id);
            const prods = cat.products.filter(
              (p) =>
                p.name.toLowerCase().includes(q.toLowerCase()) ||
                p.pdvCode.toLowerCase().includes(q.toLowerCase())
            );
            return (
              <div key={cat.id} style={{ border: '1px solid #ededed', borderRadius: 12, overflow: 'hidden' }}>
                <div
                  style={{
                    padding: '14px 18px',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    borderBottom: isOpen ? '1px solid #ededed' : 'none',
                  }}
                >
                  <strong style={{ fontSize: 16, color: '#222' }}>{cat.name}</strong>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      icon={<PlusIcon size={14} />}
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setProductModalOpen(true);
                      }}
                    >
                      Produto
                    </Button>
                    <button
                      type="button"
                      onClick={() => toggleExpand(cat.id)}
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                    >
                      <ChevronDownIcon size={20} />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {prods.map((p) => (
                      <div
                        key={p.id}
                        style={{
                          padding: '12px 18px',
                          borderBottom: '1px solid #f6f6f6',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 12,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: 8,
                              background: p.imageBg || '#f6f6f6',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 22,
                              flexShrink: 0,
                            }}
                          >
                            {p.imageEmoji || '🍽️'}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14, color: '#222' }}>{p.name}</div>
                            <div style={{ fontSize: 12, color: '#545454' }}>{p.description}</div>
                            <div style={{ fontSize: 11, color: '#7a7a7a' }}>PDV: {p.pdvCode}</div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                          <strong style={{ fontSize: 14, color: '#222' }}>
                            R$ {p.price.toFixed(2).replace('.', ',')}
                          </strong>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                            PDV <Switch checked={p.available} onChange={() => toggleProductAvailability(cat.id, p.id)} />
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                            Delivery{' '}
                            <Switch
                              checked={p.availableInDelivery ?? true}
                              onChange={() => toggleProductDelivery(cat.id, p.id)}
                            />
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCatId(cat.id);
                              setProductModalOpen(true);
                            }}
                            style={{ border: 'none', background: 'transparent', color: '#545454', cursor: 'pointer' }}
                          >
                            <EditIcon size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div style={{ padding: 24, textAlign: 'center', color: '#545454' }}>
            Grupos de complementos (Molhos, Adicionais, Bebidas Combo) configurados.
          </div>
        )}
      </div>

      <ProductModal
        open={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        categoryId={editingCatId}
      />
    </div>
  );
};

export const ModuleDirectoryPage: React.FC<{ title?: string; subtitle?: string }> = ({
  title = 'Todos os Módulos',
  subtitle = 'Selecione uma área do sistema para gerenciar',
}) => {
  const { tables } = useDashboardStore();
  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ background: '#f6f6f6', border: '1px solid #ededed', borderRadius: 12, padding: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div style={{ background: '#fff', border: '1px solid #ededed', borderRadius: 12, padding: 16, textAlign: 'center' }}>
            <strong style={{ fontSize: 24, fontWeight: 600, color: '#222' }}>{tables.length}</strong>
            <div style={{ fontSize: 13, color: '#545454' }}>Mesas e Comandas cadastradas</div>
          </div>
          <div style={{ background: '#fff', border: '1px solid #ededed', borderRadius: 12, padding: 16, textAlign: 'center' }}>
            <strong style={{ fontSize: 24, fontWeight: 600, color: '#2ec9b7' }}>Online</strong>
            <div style={{ fontSize: 13, color: '#545454' }}>Status operacional</div>
          </div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #ededed', borderRadius: 12, padding: 20 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#222' }}>{title}</h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#545454' }}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
};
