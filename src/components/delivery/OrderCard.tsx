import React, { useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { DeliveryOrder, OrderStatus } from '../../data/mockData';
import {
  ArrowForwardIcon,
  ClockIcon,
  EyeIcon,
  IfoodBadgeIcon,
  MoreVerticalIcon,
  MotoIcon,
  PrinterIcon,
  StoreBagIcon,
  WarningIcon,
} from '../icons/TakeatIcons';
import { Checkbox, DropdownMenuBox, useOutsideClick } from '../ui/Primitives';

const CardContainer = styled.div<{ $isTurbo?: boolean }>`
  width: 100%;
  display: flex;
  gap: 8px;
  padding: 8px 0;
  flex-direction: column;
  ${({ $isTurbo }) =>
    $isTurbo &&
    css`
      background: linear-gradient(90deg, rgba(255, 248, 235, 0.55) 0%, #ffffff 100%);
      border-radius: 6px;
      padding: 8px 6px;
    `}

  &:first-child {
    padding-top: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid #cdcdcd;
  }
`;

const CardHeaderBox = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #f6f6f6;
  gap: 4px;
  padding: 4px 8px 4px 4px;
  border-radius: 5px;
`;

const HeaderMain = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;

const HeaderLeading = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
`;

const HeaderContent = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
`;

const OrderTitleRow = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
`;

const BrandMiniAvatar = styled.div`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #c8131b;
  color: #ffffff;
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const OrderNumber = styled.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 15px;
  font-weight: 700;
  line-height: normal;
  white-space: nowrap;
`;

const OrderTypeLabel = styled.span`
  min-width: 0;
  overflow: hidden;
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.1px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const RetiradaPill = styled.div`
  display: flex;
  padding: 2px 8px;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: #7a7a7a;
  span {
    color: #f6f6f6;
    font-family: 'Poppins', sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0.1px;
  }
`;

const ChannelBadge = styled.span<{ $bg: string; $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 6px;
  border-radius: 4px;
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
`;

const HeaderAuxText = styled.span`
  color: #545454;
  font-family: 'Poppins', sans-serif;
  font-size: 10px;
  font-weight: 500;
  line-height: normal;
  text-align: left;
`;

const DateInfo = styled.div`
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  margin-left: 8px;
  color: #222222;
  font-family: 'Poppins', sans-serif;
`;

const DateText = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: normal;
  white-space: nowrap;
`;

const TimeText = styled.span`
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  white-space: nowrap;
`;

const TimerPill = styled.div<{ $type: OrderStatus }>`
  display: flex;
  padding: 2px 6px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 100px;
  white-space: nowrap;
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  background: ${({ $type }) => {
    switch ($type) {
      case 'accepted':
        return '#fff8eb';
      case 'ready':
        return '#fff2ea';
      case 'ongoing':
        return '#e6f7ff';
      default:
        return 'rgba(200, 19, 27, 0.1)';
    }
  }};
`;

const CardBodyRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;

const ClientName = styled.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: normal;
  text-align: left;
`;

const ClientOrderCount = styled.span`
  color: #666666;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
`;

const ClientPhone = styled.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: normal;
  text-align: left;
`;

const AddressText = styled.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  text-align: left;
`;

const MotoboyLine = styled.span`
  color: #545454;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  strong {
    color: #222222;
  }
`;

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
`;

const PaidPill = styled.span<{ $paid: boolean }>`
  padding: 2px 8px;
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  background: ${({ $paid }) => ($paid ? '#ebfaf8' : '#fae8e9')};
  color: ${({ $paid }) => ($paid ? '#0f635a' : '#c8131b')};
`;

const ActionsCol = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  align-self: flex-start;
`;

const ActionIconBtn = styled.button<{ $color: string }>`
  border: none;
  background: transparent;
  padding: 2px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ $color }) => $color};
  border-radius: 4px;
  outline: none;

  &:hover {
    background: #f6f6f6;
  }

  &:focus-visible {
    outline: 2px solid #c8131b;
  }
`;

const formatElapsed = (iso?: string | null) => {
  if (!iso) return '0h0m';
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return `${h}h${m}m`;
};

const formatDateShort = (iso: string) => {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    date: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${String(d.getFullYear()).slice(-2)}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  };
};

interface OrderCardProps {
  order: DeliveryOrder;
  selectable?: boolean;
  selected?: boolean;
  onToggleSelect?: () => void;
  onAdvance: (order: DeliveryOrder) => void;
  onViewDetails: (order: DeliveryOrder) => void;
  onCancel: (order: DeliveryOrder) => void;
  onPrint: (order: DeliveryOrder) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  order,
  selectable,
  selected,
  onToggleSelect,
  onAdvance,
  onViewDetails,
  onCancel,
  onPrint,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [, setTick] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useOutsideClick(menuRef, menuOpen, () => setMenuOpen(false));

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30_000);
    return () => clearInterval(id);
  }, []);

  const status = order.basket.order_status;
  const { date, time } = formatDateShort(order.basket.start_time);

  const stageTimeAnchor =
    status === 'accepted'
      ? order.accepted_at || order.basket.start_time
      : status === 'ready' || status === 'ongoing'
      ? order.ready_at || order.accepted_at || order.basket.start_time
      : order.basket.start_time;

  const prepTime = formatElapsed(order.basket.start_time);
  const stepTime = formatElapsed(stageTimeAnchor);

  const renderChannelIcon = () => {
    if (order.sales_channel === 'IFOOD') {
      return <IfoodBadgeIcon size={20} style={{ color: '#c8131b' }} />;
    }
    if (order.sales_channel === '99FOOD') {
      return <ChannelBadge $bg="#FFEBC8" $color="#99670F">99</ChannelBadge>;
    }
    if (order.sales_channel === 'NEEMO') {
      return <ChannelBadge $bg="#E6F7FF" $color="#016999">Neemo</ChannelBadge>;
    }
    return order.with_withdrawal ? (
      <StoreBagIcon size={18} style={{ color: '#c8131b' }} />
    ) : (
      <MotoIcon size={18} style={{ color: '#c8131b' }} />
    );
  };

  const renderOrderType = () => {
    if (order.with_withdrawal && order.scheduled_to) {
      return <OrderTypeLabel>Retirada Agendada</OrderTypeLabel>;
    }
    if (order.with_withdrawal) {
      return (
        <RetiradaPill>
          <span>Retirada</span>
        </RetiradaPill>
      );
    }
    if (order.scheduled_to) {
      return <OrderTypeLabel>Delivery Agendado</OrderTypeLabel>;
    }
    return <OrderTypeLabel>Delivery</OrderTypeLabel>;
  };

  const etaFormatted = order.ifood_delivery_time
    ? (() => {
        const d = new Date(order.ifood_delivery_time);
        const pad = (n: number) => String(n).padStart(2, '0');
        return `${pad(d.getHours())}h${pad(d.getMinutes())}`;
      })()
    : null;

  const brandInitials = order.brand.fantasy_name
    .split(' ')
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'CP';

  return (
    <CardContainer $isTurbo={order.is_turbo}>
      <CardHeaderBox>
        <HeaderMain>
          <HeaderLeading>
            {selectable && status !== 'pending' && status !== 'delivered' && (
              <Checkbox checked={!!selected} onChange={onToggleSelect} />
            )}
            <HeaderContent>
              <OrderTitleRow>
                <BrandMiniAvatar>{brandInitials}</BrandMiniAvatar>
                {renderChannelIcon()}
                <OrderNumber>#{order.attendance_password}</OrderNumber>
                {renderOrderType()}
              </OrderTitleRow>
              {order.is_turbo && (
                <ChannelBadge $bg="#FFF8EB" $color="#CC5F14">
                  ⚡ Turbo iFood
                </ChannelBadge>
              )}
              <HeaderAuxText>{order.brand.fantasy_name}</HeaderAuxText>
            </HeaderContent>
          </HeaderLeading>

          <DateInfo>
            {!order.scheduled_to && <DateText>{date}</DateText>}
            <TimeText>{time}</TimeText>
          </DateInfo>
        </HeaderMain>
      </CardHeaderBox>

      {!order.scheduled_to && status !== 'delivered' && status !== 'canceled' && (
        <TimerPill $type={status}>
          <ClockIcon size={16} />
          <strong>Preparo:</strong>
          <span>{prepTime}</span>
          <span>|</span>
          <strong>Nessa etapa:</strong>
          <span>{stepTime}</span>
        </TimerPill>
      )}

      <CardBodyRow>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <ClientName>{order.buyer.name}</ClientName>
            {order.buyer.has_observation && (
              <span title={order.buyer.observation || 'Há uma observação sobre este cliente'} style={{ display: 'inline-flex', color: '#FFA814' }}>
                <WarningIcon size={15} />
              </span>
            )}
          </div>

          {order.buyer_order_count > 0 && (
            <ClientOrderCount>{order.buyer_order_count}º pedido deste cliente</ClientOrderCount>
          )}

          {order.basket.schedule && (
            <ClientPhone>
              <strong>{order.basket.schedule}</strong>
            </ClientPhone>
          )}

          <ClientPhone>{order.buyer.phone}</ClientPhone>

          {!order.with_withdrawal && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <AddressText>
                Bairro: {order.buyer.delivery_address.neighborhood} - {order.buyer.delivery_address.city}
              </AddressText>
              <AddressText>CEP: {order.buyer.delivery_address.zip_code}</AddressText>
            </div>
          )}

          {order.motoboy && (
            <MotoboyLine>
              <strong>Motoboy:</strong> {order.motoboy.name}
            </MotoboyLine>
          )}

          <FooterRow>
            {etaFormatted && (
              <span style={{ fontSize: 12, color: '#545454', background: '#f6f6f6', padding: '4px 8px', borderRadius: 8 }}>
                Previsão de entrega: <strong style={{ color: '#222' }}>{etaFormatted}</strong> · 📷 {order.dispatchProofCount ?? 0}
              </span>
            )}
            {!etaFormatted && (
              <span style={{ fontSize: 12, color: '#545454', background: '#f6f6f6', padding: '4px 8px', borderRadius: 8 }}>
                📷 {order.dispatchProofCount ?? 0}
              </span>
            )}
          </FooterRow>
        </div>

        <ActionsCol ref={menuRef}>
          {status !== 'delivered' && status !== 'canceled' && (
            <ActionIconBtn
              type="button"
              $color={status === 'pending' ? '#3BD2C1' : '#2ec9b7'}
              title={status === 'pending' ? 'Aceitar e imprimir' : 'Avançar pedido'}
              onClick={() => onAdvance(order)}
            >
              {status === 'pending' ? <PrinterIcon size={18} /> : <ArrowForwardIcon size={20} />}
            </ActionIconBtn>
          )}

          <ActionIconBtn
            type="button"
            $color="#FFA814"
            title="Ver detalhes do pedido"
            onClick={() => onViewDetails(order)}
          >
            <EyeIcon size={20} />
          </ActionIconBtn>

          {status !== 'canceled' && (
            <ActionIconBtn
              type="button"
              $color="#545454"
              title="Mais ações"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <MoreVerticalIcon size={20} />
            </ActionIconBtn>
          )}

          {menuOpen && (
            <DropdownMenuBox $width="180px">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onPrint(order);
                }}
                style={menuBtnStyle}
              >
                Imprimir comanda
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onViewDetails(order);
                }}
                style={menuBtnStyle}
              >
                Ver pagamentos
              </button>
              {status !== 'delivered' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onCancel(order);
                  }}
                  style={{ ...menuBtnStyle, color: '#c8131b', fontWeight: 600 }}
                >
                  Cancelar pedido
                </button>
              )}
            </DropdownMenuBox>
          )}
        </ActionsCol>
      </CardBodyRow>
    </CardContainer>
  );
};

const menuBtnStyle: React.CSSProperties = {
  border: 'none',
  background: 'transparent',
  textAlign: 'left',
  padding: '8px 10px',
  borderRadius: '6px',
  fontSize: '13px',
  color: '#222222',
  cursor: 'pointer',
  fontFamily: 'Poppins, sans-serif',
};
