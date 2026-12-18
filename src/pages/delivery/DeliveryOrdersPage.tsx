import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { DeliveryOrder, OrderStatus } from '../../data/mockData';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  CalendarIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DispatchIcon,
  ExchangeIcon,
  FilterListIcon,
  LocationIcon,
  PlayCircleIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  SettingsGearIcon,
} from '../../components/icons/TakeatIcons';
import {
  Button,
  Checkbox,
  DropdownMenuBox,
  Modal,
  SearchInput,
  TakeatTabs,
  useOutsideClick,
} from '../../components/ui/Primitives';
import { NewOrderModal } from '../../components/delivery/NewOrderModal';
import { OrderCard } from '../../components/delivery/OrderCard';
import { OrderDetailsModal } from '../../components/delivery/OrderDetailsModal';

const PageContainer = styled.div`
  width: 100%;
  height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
`;

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding-bottom: 20px;
  gap: 16px 24px;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 320px;
  min-width: 0;
  max-width: 1000px;
  flex-wrap: wrap;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  margin-left: auto;
`;

const DeliveryLinksLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #3d3d3d;
  line-height: 20px;
  letter-spacing: 0.014px;
  white-space: nowrap;
  flex-shrink: 0;
`;

const SingleLinkCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #7a7a7a;
  border-radius: 12px;
`;

const LinkUrl = styled.a`
  font-size: 14px;
  font-weight: 500;
  color: #222222;
  line-height: 20px;
  letter-spacing: 0.1px;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const LinkBrandName = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #545454;
  line-height: 16px;
  letter-spacing: 0.5px;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
`;

const HeaderActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px 0 8px;
  background: transparent;
  border: 1px solid #c8131b;
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s;

  &:hover {
    background: #fef2f2;
  }

  svg {
    width: 18px;
    height: 18px;
    fill: #c8131b;
    color: #c8131b;
  }

  span {
    font-size: 14px;
    font-weight: 600;
    color: #c8131b;
    line-height: 20px;
    letter-spacing: 0.1px;
    white-space: nowrap;
  }
`;

const PlantaoPopover = styled.div`
  position: absolute;
  right: 0;
  top: 40px;
  border-radius: 8px;
  padding: 20px;
  background-color: #ffffff;
  width: 322px;
  z-index: 200;
  filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.2));
  p {
    font-weight: 500;
    font-size: 15px;
    margin: 0 0 10px;
    color: #222222;
  }
`;

const FilterArea = styled.div`
  display: flex;
  padding: 8px;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  margin-bottom: 12px;
  background: #ffffff;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.14), 0px 0px 2px 0px rgba(0, 0, 0, 0.12);
  flex-wrap: wrap;
`;

const SquareButton = styled.button`
  display: flex;
  min-width: 50px;
  height: 40px;
  padding: 0 12px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  border-radius: 12px;
  font-size: 8px;
  font-weight: 600;
  background: #f6f6f6;
  border: none;
  cursor: pointer;
  &:hover {
    filter: brightness(0.95);
  }
`;

const FilterBadge = styled.span`
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: #cc5f14;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
`;

const LugarPedidos = styled.div<{ $first: boolean }>`
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
  height: calc(100vh - 176px);
  min-height: 570px;
  background-color: #ffffff;
  border-top: none;
  padding: 20px;
  gap: 10px;
  box-shadow: 1px 0px 5px 1px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  border-top-left-radius: ${({ $first }) => ($first ? '0px' : '12px')};
  transition: border-radius 0.2s;
`;

const KanbanCol = styled.div<{ $borderColor: string }>`
  position: relative;
  overflow: hidden;
  min-width: 300px;
  padding: 0;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid ${({ $borderColor }) => $borderColor};
  filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.2));
  flex: 1 1 300px;
`;

const KanbanColHeader = styled.div<{ $bg: string; $hasExtra?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $hasExtra }) => ($hasExtra ? '10px' : '0')};
  background-color: ${({ $bg }) => $bg};
  color: #ffffff;
  width: 100%;
  padding: ${({ $hasExtra }) => ($hasExtra ? '10px 8px' : '12px 8px')};
  border-radius: 6px 6px 0 0;
  font-family: 'Poppins', sans-serif;
  font-size: 20px;
  font-weight: 900;
  line-height: normal;
`;

const KanbanHeaderTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 26px;
  width: 100%;
`;

const ItemsCountBadge = styled.span<{ $color: string }>`
  display: flex;
  background: #ffffff;
  justify-content: center;
  align-items: center;
  height: 25px;
  min-width: 25px;
  padding: 0 5px;
  border-radius: 50%;
  color: ${({ $color }) => $color};
  font-family: 'Poppins', sans-serif;
  font-size: 18px;
  font-weight: 700;
`;

const ColumnActionBtn = styled.button<{ $color: string }>`
  width: 100%;
  height: 32px;
  border-radius: 6px;
  border: none;
  background: #ffffff;
  color: ${({ $color }) => $color};
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);

  &:hover {
    background: #fefefe;
    filter: brightness(0.98);
  }
`;

const KanbanBody = styled.div`
  display: flex;
  flex-direction: column;
  padding: 8px;
  background-color: #ffffff;
  color: #222222;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
`;

const EmptyColState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: 16px;
  color: #666666;
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
`;

const SelectionFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  background: #fff2ea;
  border-top: 1px solid #c6c6c6;
  gap: 8px;
`;

const normalizeText = (s: string) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const DeliveryOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    orders,
    motoboys,
    selectedOrderIds,
    toggleOrderSelect,
    clearSelection,
    advanceOrderStatus,
    cancelOrder,
    finishDeliveredBatch,
  } = useDashboardStore();

  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderBy, setOrderBy] = useState<'oldest' | 'newest' | 'neighborhood'>('oldest');
  const [channels, setChannels] = useState<string[]>(['all']);
  const [paidFilter, setPaidFilter] = useState({ paid: true, unpaid: true });

  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [deliveredFilterOpen, setDeliveredFilterOpen] = useState(false);
  const [plantaoOpen, setPlantaoOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [newOrderOpen, setNewOrderOpen] = useState(false);
  const [detailsOrder, setDetailsOrder] = useState<DeliveryOrder | null>(null);
  const [cancelTarget, setCancelTarget] = useState<DeliveryOrder | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [motoboyTarget, setMotoboyTarget] = useState<DeliveryOrder | null>(null);
  const [selectedMotoboyId, setSelectedMotoboyId] = useState<number>(motoboys[0]?.id || 1);

  const sortRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  useOutsideClick(sortRef, sortMenuOpen, () => setSortMenuOpen(false));
  useOutsideClick(filterRef, filterMenuOpen, () => setFilterMenuOpen(false));

  const toggleChannel = (ch: string) => {
    if (ch === 'all') {
      setChannels(['all']);
      return;
    }
    setChannels((prev) => {
      const base = prev.filter((x) => x !== 'all');
      const next = base.includes(ch) ? base.filter((x) => x !== ch) : [...base, ch];
      return next.length === 0 ? ['all'] : next;
    });
  };

  const getOrderPersonalChannel = (o: DeliveryOrder) => {
    if (o.sales_channel === 'IFOOD') return 'ifood';
    if (o.sales_channel === '99FOOD') return '99food';
    if (o.sales_channel === 'NEEMO') return 'neemo';
    return o.with_withdrawal ? 'withdrawal' : 'delivery';
  };

  const filterAndSort = (list: DeliveryOrder[]) => {
    const q = normalizeText(searchQuery.trim());
    return list
      .filter((o) => {
        if (!channels.includes('all') && !channels.includes(getOrderPersonalChannel(o))) {
          return false;
        }
        if (!q) return true;
        return (
          normalizeText(o.attendance_password).includes(q) ||
          normalizeText(o.buyer.name).includes(q) ||
          normalizeText(o.buyer.phone).includes(q) ||
          normalizeText(o.buyer.delivery_address.neighborhood).includes(q) ||
          normalizeText(o.buyer.delivery_address.city).includes(q)
        );
      })
      .sort((a, b) => {
        if (orderBy === 'neighborhood') {
          const cmp = a.buyer.delivery_address.neighborhood.localeCompare(
            b.buyer.delivery_address.neighborhood
          );
          if (cmp !== 0) return cmp;
        }
        const ta = new Date(a.basket.start_time).getTime();
        const tb = new Date(b.basket.start_time).getTime();
        return orderBy === 'newest' ? tb - ta : ta - tb;
      });
  };

  const scheduledOrders = useMemo(
    () => orders.filter((o) => !!o.scheduled_to && o.basket.order_status !== 'canceled'),
    [orders]
  );

  const activeOrders = useMemo(
    () => orders.filter((o) => !o.scheduled_to && o.basket.order_status !== 'canceled'),
    [orders]
  );

  const pendingList = filterAndSort(activeOrders.filter((o) => o.basket.order_status === 'pending'));
  const acceptedList = filterAndSort(activeOrders.filter((o) => o.basket.order_status === 'accepted'));
  const readyList = filterAndSort(activeOrders.filter((o) => o.basket.order_status === 'ready'));
  const ongoingList = filterAndSort(activeOrders.filter((o) => o.basket.order_status === 'ongoing'));
  const deliveredList = filterAndSort(
    activeOrders
      .filter((o) => o.basket.order_status === 'delivered')
      .filter((o) => (paidFilter.paid && o.is_paid) || (paidFilter.unpaid && !o.is_paid))
  );
  const canceledList = filterAndSort(orders.filter((o) => o.basket.order_status === 'canceled'));

  const handleAdvance = (order: DeliveryOrder) => {
    const status = order.basket.order_status;
    if (status === 'pending') {
      advanceOrderStatus(order.basket.id, 'accepted');
      toast.success(`Pedido #${order.attendance_password} aceito!`);
      return;
    }
    if (status === 'accepted') {
      advanceOrderStatus(order.basket.id, 'ready');
      toast.success(`Pedido #${order.attendance_password} marcado como pronto!`);
      return;
    }
    if (status === 'ready') {
      if (order.with_withdrawal) {
        advanceOrderStatus(order.basket.id, 'delivered');
        toast.success(`Retirada #${order.attendance_password} entregue!`);
      } else {
        setMotoboyTarget(order);
      }
      return;
    }
    if (status === 'ongoing') {
      advanceOrderStatus(order.basket.id, 'delivered');
      toast.success(`Pedido #${order.attendance_password} entregue!`);
    }
  };

  const deliveryUrl = `https://pedido.takeat.app/${user.name}`;
  const activeFilterCount = channels.includes('all') ? 0 : channels.length;

  const renderColumn = (
    title: string,
    color: string,
    borderColor: string,
    list: DeliveryOrder[],
    opts?: {
      showNewOrder?: boolean;
      showRoutesBtn?: boolean;
      showFinishBills?: boolean;
      selectable?: boolean;
      emptyMessage?: string;
    }
  ) => (
    <KanbanCol $borderColor={borderColor}>
      <KanbanColHeader
        $bg={color}
        $hasExtra={!!(opts?.showNewOrder || opts?.showRoutesBtn || opts?.showFinishBills)}
      >
        <KanbanHeaderTop>
          <div style={{ lineHeight: 1.2, textAlign: 'left' }}>{title}</div>
          <div style={{ display: 'flex', alignItems: 'center', position: 'relative', gap: 6 }}>
            {opts?.showFinishBills && (
              <button
                type="button"
                title="Filtrar pagos / não pagos"
                onClick={() => setDeliveredFilterOpen((v) => !v)}
                style={{
                  border: 'none',
                  borderRadius: 6,
                  background: '#1d9688',
                  color: '#fff',
                  height: 30,
                  padding: '0 8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <FilterListIcon size={18} />
              </button>
            )}
            <ItemsCountBadge $color={color}>{list.length}</ItemsCountBadge>

            {opts?.showFinishBills && deliveredFilterOpen && (
              <DropdownMenuBox $width="180px">
                <Checkbox
                  label="Pago"
                  checked={paidFilter.paid}
                  onChange={() => setPaidFilter((p) => ({ ...p, paid: !p.paid }))}
                />
                <Checkbox
                  label="Não Pagos"
                  checked={paidFilter.unpaid}
                  onChange={() => setPaidFilter((p) => ({ ...p, unpaid: !p.unpaid }))}
                />
              </DropdownMenuBox>
            )}
          </div>
        </KanbanHeaderTop>

        {opts?.showNewOrder && (
          <ColumnActionBtn type="button" $color={color} onClick={() => setNewOrderOpen(true)}>
            <PlusIcon size={18} />
            Fazer pedido
          </ColumnActionBtn>
        )}

        {opts?.showRoutesBtn && (
          <ColumnActionBtn
            type="button"
            $color={color}
            onClick={() => navigate(`/delivery/routes-in-progress?name=${user.name}`)}
          >
            <LocationIcon size={18} />
            Rotas em andamento
          </ColumnActionBtn>
        )}

        {opts?.showFinishBills && (
          <ColumnActionBtn
            type="button"
            $color={color}
            onClick={() => {
              const count = finishDeliveredBatch();
              toast.success(
                count > 0
                  ? `${count} comanda(s) paga(s) finalizada(s)!`
                  : 'Nenhuma comanda 100% paga para finalizar.'
              );
            }}
          >
            Finalizar comandas
          </ColumnActionBtn>
        )}
      </KanbanColHeader>

      <KanbanBody>
        {list.length === 0 ? (
          <EmptyColState>
            <p style={{ margin: 0 }}>{opts?.emptyMessage || 'Não há pedido'}</p>
            <p style={{ margin: 0 }}>no momento</p>
          </EmptyColState>
        ) : (
          list.map((order) => (
            <OrderCard
              key={order.basket.id}
              order={order}
              selectable={opts?.selectable}
              selected={selectedOrderIds.includes(order.basket.id)}
              onToggleSelect={() => toggleOrderSelect(order.basket.id)}
              onAdvance={handleAdvance}
              onViewDetails={(o) => setDetailsOrder(o)}
              onCancel={(o) => setCancelTarget(o)}
              onPrint={(o) => {
                setDetailsOrder(o);
                toast.success(`Comanda #${o.attendance_password} enviada para impressão`);
              }}
            />
          ))
        )}
      </KanbanBody>

      {opts?.selectable && selectedOrderIds.length > 0 && (
        <SelectionFooter>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#994409' }}>
            {selectedOrderIds.length} selecionado(s)
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <Button size="small" variant="outlined" color="orange" onClick={clearSelection}>
              Limpar
            </Button>
            <Button
              size="small"
              color="orange"
              onClick={() => {
                selectedOrderIds.forEach((id) =>
                  advanceOrderStatus(id, 'ongoing', motoboys[0]?.id)
                );
                clearSelection();
                toast.success('Pedidos despachados para rota!');
              }}
            >
              Despachar rota
            </Button>
          </div>
        </SelectionFooter>
      )}
    </KanbanCol>
  );

  return (
    <PageContainer>
      <Wrapper>
        <Header>
          <HeaderLeft>
            <DeliveryLinksLabel>Seus links de delivery:</DeliveryLinksLabel>
            <SingleLinkCard>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <LinkUrl href={deliveryUrl} target="_blank" rel="noreferrer">
                    {deliveryUrl}
                  </LinkUrl>
                  <LinkBrandName>{user.fantasy_name}</LinkBrandName>
                </div>
              </div>
              <Button
                variant="outlined"
                size="medium"
                icon={copiedLink ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(deliveryUrl);
                  } catch {}
                  setCopiedLink(true);
                  toast.success('Link de delivery copiado!');
                  setTimeout(() => setCopiedLink(false), 2000);
                }}
              >
                {copiedLink ? 'Copiado' : 'Copiar'}
              </Button>
            </SingleLinkCard>
          </HeaderLeft>

          <HeaderRight>
            <HeaderActions>
              <div style={{ position: 'relative' }}>
                <HeaderActionButton type="button" onClick={() => setPlantaoOpen((v) => !v)}>
                  <PlayCircleIcon size={18} />
                  <span>Plantão tira dúvidas</span>
                </HeaderActionButton>
                {plantaoOpen && (
                  <PlantaoPopover>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
                      <CloseIcon
                        size={18}
                        style={{ color: '#c8131b', cursor: 'pointer' }}
                        onClick={() => setPlantaoOpen(false)}
                      />
                    </div>
                    <p>
                      Atendimento coletivo ao vivo com especialistas para sanar dúvidas do sistema.
                    </p>
                    <p style={{ fontSize: 13, color: '#545454' }}>
                      Programação: 9h às 12h e 14h às 18h de segunda à sexta.
                    </p>
                  </PlantaoPopover>
                )}
              </div>

              <HeaderActionButton
                type="button"
                onClick={() => toast('Tutorial: gerencie pedidos arrastando ou clicando na seta verde.')}
              >
                <PlayCircleIcon size={18} />
                <span>Tutorial</span>
              </HeaderActionButton>

              <HeaderActionButton
                type="button"
                onClick={() => toast.success('Comprovante de despacho habilitado nas rotas.')}
              >
                <DispatchIcon size={18} />
                <span>Comprovante de Despacho</span>
              </HeaderActionButton>
            </HeaderActions>
          </HeaderRight>
        </Header>

        <div style={{ width: 250, marginBottom: 12 }}>
          <SearchInput
            iconLeft={<SearchIcon size={20} />}
            placeholder="Pesquise qualquer coisa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery('')}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <TakeatTabs
            selected={activeTab}
            onChangeTab={setActiveTab}
            tabs={[
              'Pedidos Novos e Em Andamento',
              'Pedidos Agendados',
              'Pedidos Entregues',
              'Pedidos Cancelados',
            ]}
            counter={[null, scheduledOrders.length, null, null]}
          />

          {activeTab !== 3 && (
            <FilterArea>
              <SquareButton
                type="button"
                onClick={() => toast.success('Pedidos atualizados!')}
              >
                <RefreshIcon size={16} style={{ color: '#2ec9b7' }} />
                <span style={{ color: '#2ec9b7' }}>Atualizar</span>
              </SquareButton>

              <SquareButton
                type="button"
                onClick={() => navigate(`/delivery/scheduled-calendar?name=${user.name}`)}
              >
                <CalendarIcon size={16} style={{ color: '#c8131b' }} />
                <span style={{ color: '#6c6c6c' }}>Agenda</span>
              </SquareButton>

              <SquareButton
                type="button"
                onClick={() => navigate(`/delivery/routes-in-progress?name=${user.name}`)}
              >
                <LocationIcon size={18} style={{ color: '#c8131b' }} />
                <span style={{ color: '#6c6c6c' }}>Rotas</span>
              </SquareButton>

              <SquareButton
                type="button"
                onClick={() => navigate(`/delivery/config?name=${user.name}`)}
              >
                <SettingsGearIcon size={16} style={{ color: '#6c6c6c' }} />
                <span style={{ color: '#6c6c6c' }}>Config.</span>
              </SquareButton>

              <div ref={sortRef} style={{ position: 'relative' }}>
                <SquareButton
                  type="button"
                  style={{ background: '#CC5F14', opacity: 0.8, color: '#ffffff' }}
                  onClick={() => setSortMenuOpen((v) => !v)}
                >
                  <ExchangeIcon size={16} style={{ color: '#ffffff' }} />
                  <span style={{ color: '#ffffff' }}>Ordenar</span>
                </SquareButton>
                {sortMenuOpen && (
                  <DropdownMenuBox $width="240px">
                    <Checkbox
                      label="Por Bairro"
                      checked={orderBy === 'neighborhood'}
                      onChange={() => {
                        setOrderBy('neighborhood');
                        setSortMenuOpen(false);
                      }}
                    />
                    <Checkbox
                      label="Pedido novo > pedido antigo"
                      checked={orderBy === 'newest'}
                      onChange={() => {
                        setOrderBy((prev) => (prev === 'newest' ? 'oldest' : 'newest'));
                        setSortMenuOpen(false);
                      }}
                    />
                  </DropdownMenuBox>
                )}
              </div>

              <div ref={filterRef} style={{ position: 'relative' }}>
                <Button
                  variant="outlined"
                  size="medium"
                  style={{
                    borderColor: '#7A7A7A',
                    color: '#7A7A7A',
                    position: 'relative',
                  }}
                  icon={<FilterListIcon size={18} />}
                  onClick={() => setFilterMenuOpen((v) => !v)}
                >
                  Filtro
                  {activeFilterCount > 0 && <FilterBadge>{activeFilterCount}</FilterBadge>}
                </Button>
                {filterMenuOpen && (
                  <DropdownMenuBox $width="196px">
                    <Checkbox
                      label="Todos"
                      checked={channels.includes('all')}
                      onChange={() => toggleChannel('all')}
                    />
                    <Checkbox
                      label="Delivery"
                      checked={channels.includes('all') || channels.includes('delivery')}
                      onChange={() => toggleChannel('delivery')}
                    />
                    <Checkbox
                      label="iFood"
                      checked={channels.includes('all') || channels.includes('ifood')}
                      onChange={() => toggleChannel('ifood')}
                    />
                    <Checkbox
                      label="99Food"
                      checked={channels.includes('all') || channels.includes('99food')}
                      onChange={() => toggleChannel('99food')}
                    />
                    <Checkbox
                      label="Neemo"
                      checked={channels.includes('all') || channels.includes('neemo')}
                      onChange={() => toggleChannel('neemo')}
                    />
                    <Checkbox
                      label="Retirada"
                      checked={channels.includes('all') || channels.includes('withdrawal')}
                      onChange={() => toggleChannel('withdrawal')}
                    />
                  </DropdownMenuBox>
                )}
              </div>

              <SquareButton
                type="button"
                style={{ width: 98, padding: '0 6px', lineHeight: '1.15', position: 'relative' }}
                onClick={() => toast('Nenhum pedido de ajuda pendente no momento.')}
              >
                <span style={{ color: '#c8131b', fontSize: 14, lineHeight: 1 }}>●</span>
                <span style={{ color: '#c8131b', whiteSpace: 'nowrap' }}>Pedidos de ajuda</span>
              </SquareButton>
            </FilterArea>
          )}
        </div>

        {activeTab === 0 && (
          <LugarPedidos $first>
            {renderColumn('NOVOS PEDIDOS', '#fe1933', '#fb4a20', pendingList, {
              showNewOrder: true,
              emptyMessage: 'Não há pedido no momento',
            })}
            {renderColumn('EM ANDAMENTO', '#ffa814', '#ffa814', acceptedList)}
            {renderColumn('PRONTO', '#FF7D24', '#FF7D24', readyList, {
              selectable: true,
            })}
            {renderColumn('EM ROTA', '#01AFFF', '#01AFFF', ongoingList, {
              showRoutesBtn: true,
            })}
            {renderColumn('ENTREGUE', '#2EC9B7', '#2EC9B7', deliveredList, {
              showFinishBills: true,
            })}
          </LugarPedidos>
        )}

        {activeTab === 1 && (
          <LugarPedidos $first={false}>
            {renderColumn(
              'NOVOS AGENDADOS',
              '#fe1933',
              '#fb4a20',
              filterAndSort(scheduledOrders.filter((o) => o.basket.order_status === 'pending'))
            )}
            {renderColumn(
              'EM PREPARO AGENDADOS',
              '#ffa814',
              '#ffa814',
              filterAndSort(scheduledOrders.filter((o) => o.basket.order_status === 'accepted'))
            )}
            {renderColumn(
              'PRONTOS AGENDADOS',
              '#FF7D24',
              '#FF7D24',
              filterAndSort(scheduledOrders.filter((o) => o.basket.order_status === 'ready'))
            )}
          </LugarPedidos>
        )}

        {activeTab === 2 && (
          <LugarPedidos $first={false}>
            {renderColumn('ENTREGUES', '#2EC9B7', '#2EC9B7', deliveredList, {
              showFinishBills: true,
            })}
          </LugarPedidos>
        )}

        {activeTab === 3 && (
          <LugarPedidos $first={false}>
            {renderColumn('PEDIDOS CANCELADOS', '#c8131b', '#c8131b', canceledList, {
              emptyMessage: 'Nenhum pedido cancelado',
            })}
          </LugarPedidos>
        )}
      </Wrapper>

      <OrderDetailsModal
        order={detailsOrder ? orders.find((o) => o.basket.id === detailsOrder.basket.id) || null : null}
        onClose={() => setDetailsOrder(null)}
        onCancel={(o) => setCancelTarget(o)}
      />

      <NewOrderModal open={newOrderOpen} onClose={() => setNewOrderOpen(false)} />

      <Modal open={!!motoboyTarget} onClose={() => setMotoboyTarget(null)} width="460px">
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#4d4d4c' }}>
              Adicionar motoboy a essa entrega?
            </h3>
            <CloseIcon
              size={20}
              style={{ color: '#c8131b', cursor: 'pointer' }}
              onClick={() => setMotoboyTarget(null)}
            />
          </div>
          <select
            value={selectedMotoboyId}
            onChange={(e) => setSelectedMotoboyId(Number(e.target.value))}
            style={{ height: 40, borderRadius: 8, border: '1px solid #7a7a7a', padding: '0 12px', fontSize: 14 }}
          >
            {motoboys
              .filter((m) => m.active)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {m.phone}
                </option>
              ))}
          </select>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <Button
              variant="outlined"
              onClick={() => {
                if (motoboyTarget) {
                  advanceOrderStatus(motoboyTarget.basket.id, 'ongoing', null);
                  toast.success('Pedido movido para Em Rota sem motoboy!');
                  setMotoboyTarget(null);
                }
              }}
            >
              Não adicionar motoboy
            </Button>
            <Button
              color="green"
              onClick={() => {
                if (motoboyTarget) {
                  advanceOrderStatus(motoboyTarget.basket.id, 'ongoing', selectedMotoboyId);
                  toast.success('Motoboy adicionado à entrega!');
                  setMotoboyTarget(null);
                }
              }}
            >
              Adicionar
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={!!cancelTarget} onClose={() => setCancelTarget(null)} width="440px">
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#222' }}>
            Tem certeza que deseja cancelar este pedido?
          </h3>
          <input
            placeholder="Justificativa do cancelamento (opcional)"
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            style={{ height: 40, borderRadius: 8, border: '1px solid #7a7a7a', padding: '0 12px', fontSize: 14 }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <Button variant="outlined" onClick={() => setCancelTarget(null)}>
              Desistir
            </Button>
            <Button
              color="red"
              onClick={() => {
                if (cancelTarget) {
                  cancelOrder(cancelTarget.basket.id, cancelReason);
                  toast.success('Pedido cancelado!');
                  setCancelReason('');
                  setCancelTarget(null);
                }
              }}
            >
              Confirmar cancelamento
            </Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
};
