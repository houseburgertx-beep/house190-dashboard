import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { css } from 'styled-components';
import toast from 'react-hot-toast';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  BellServiceIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  MotoIcon,
  PrinterIcon,
  QrCodeIcon,
  UtensilsIcon,
  WhatsappIcon,
} from '../icons/TakeatIcons';
import { Button, Modal, Switch, useOutsideClick } from '../ui/Primitives';

const HeaderBar = styled.header`
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  height: 48px;
  min-height: 48px;
  padding: 4px 8px;
  background-color: #ffffff;
  container-name: operation-header;
  container-type: inline-size;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: 0px 0px 2px 0px #0000001f, 0px 1px 2px 0px #00000024;
    clip-path: inset(0 0 -8px 0);
    pointer-events: none;
  }
`;

const HeaderSide = styled.div<{ $side: 'left' | 'right' }>`
  display: flex;
  align-items: center;
  gap: 8px;
  ${({ $side }) =>
    $side === 'left' ? 'flex: 1 1 auto; min-width: 0;' : 'flex-shrink: 0;'}
`;

const TileButton = styled.button`
  position: relative;
  box-sizing: border-box;
  flex-shrink: 0;
  min-width: 52px;
  height: 40px;
  padding: 4px 6px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  border: none;
  border-radius: 8px;
  background-color: #f6f6f6;
  cursor: pointer;
  color: #c8131b;
  font-family: 'Poppins', sans-serif;
  text-align: center;
  font-size: 8px;
  font-weight: 600;
  line-height: 12px;
  white-space: nowrap;
  transition: background-color 0.3s linear;

  &:hover {
    background-color: #ededed;
  }

  > span {
    color: inherit;
  }

  > svg {
    width: 18px;
    height: 18px;
    fill: #c8131b;
  }
`;

const TileBadge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  z-index: 1;
  box-sizing: border-box;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 2px solid #ffffff;
  border-radius: 9px;
  background-color: #ff7d24;
  color: #ffffff !important;
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
  text-align: center;
`;

const SessionInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  color: #545454;
  font-family: 'Poppins', sans-serif;
  margin-left: 4px;

  @media (max-width: 720px) {
    display: none;
  }
`;

const StoreName = styled.span`
  color: #545454;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: 0.1px;
`;

const SessionDetails = styled.span`
  color: #545454;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.5px;
  font-variant-numeric: tabular-nums;
`;

const DeliveryStatusBtn = styled.button`
  display: flex;
  flex-shrink: 0;
  height: 40px;
  padding: 4px 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 8px;
  background-color: #f6f6f6;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;

  &:hover {
    background-color: #ededed;
  }
`;

const StatusBadgesCol = styled.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const StatusPill = styled.span<{ $active: boolean }>`
  padding: 0 8px;
  border-radius: 8px;
  background-color: ${({ $active }) => ($active ? '#e4f4f2' : '#f5d9db')};
  color: ${({ $active }) => ($active ? '#2ec9b7' : '#c8131b')};
  font-size: 8px;
  font-weight: 600;
  line-height: 12px;
  white-space: nowrap;
`;

const ConnectionGroup = styled.fieldset`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 2px;
  height: 40px;
  margin: 0;
  padding: 0 4px;
  border: none;
  border-radius: 8px;
  background-color: #f6f6f6;
`;

const ConnButton = styled.button<{ $open?: boolean }>`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  border: none;
  border-radius: 6px;
  background-color: ${({ $open }) => ($open ? '#ededed' : 'transparent')};
  cursor: pointer;
  font-family: 'Poppins', sans-serif;

  &:hover {
    background-color: #ededed;
  }
`;

const ConnIconWrap = styled.span`
  position: relative;
  display: flex;
  font-size: 18px;
  color: #545454;
`;

const StatusDot = styled.span<{ $tone: 'connected' | 'disconnected' }>`
  position: absolute;
  right: -3px;
  bottom: -3px;
  box-sizing: content-box;
  width: 7px;
  height: 7px;
  border: 1.5px solid #f6f6f6;
  border-radius: 50%;
  background-color: ${({ $tone }) => ($tone === 'connected' ? '#2ec9b7' : '#c8131b')};
`;

const ConnCount = styled.span<{ $tone: 'connected' | 'disconnected' }>`
  color: ${({ $tone }) => ($tone === 'connected' ? '#1d9688' : '#c8131b')};
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.3px;
  font-variant-numeric: tabular-nums;
`;

const PopoverCard = styled.div<{ $right?: number }>`
  position: absolute;
  top: 54px;
  right: ${({ $right }) => $right ?? 8}px;
  z-index: 990;
  width: 288px;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 4px 8px 0px #00000024;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PopoverRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

export const OperationHeader: React.FC = () => {
  const navigate = useNavigate();
  const { user, orders, updateUser } = useDashboardStore();
  const [now, setNow] = useState(() => new Date());
  const [linksModalOpen, setLinksModalOpen] = useState(false);
  const [activePopover, setActivePopover] = useState<'status' | 'printer' | 'wpp' | 'store' | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useOutsideClick(popoverRef, !!activePopover, () => setActivePopover(null));

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');
  const timeStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}`;

  const pendingCount = orders.filter(
    (o) => o.table.table_type === 'delivery' && o.basket.order_status === 'pending' && !o.scheduled_to
  ).length;

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {}
    setCopiedUrl(url);
    toast.success('Link copiado!');
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const deliveryUrl = `https://pedido.takeat.app/${user.name}`;
  const catalogUrl = `https://cardapio.takeat.app/${user.name}`;

  return (
    <>
      <HeaderBar ref={popoverRef}>
        <HeaderSide $side="left">
          <TileButton type="button" onClick={() => navigate(`/operation?name=${user.name}`)}>
            <UtensilsIcon size={18} />
            <span>Operação</span>
          </TileButton>
          <TileButton type="button" onClick={() => navigate(`/delivery/orders?name=${user.name}`)}>
            <MotoIcon size={18} />
            <span>Delivery</span>
            {pendingCount > 0 && <TileBadge>{pendingCount}</TileBadge>}
          </TileButton>
          <TileButton type="button" onClick={() => setLinksModalOpen(true)}>
            <QrCodeIcon size={18} />
            <span>Links</span>
          </TileButton>

          <SessionInfo>
            <StoreName title={user.fantasy_name}>{user.fantasy_name}</StoreName>
            <SessionDetails>
              {user.operatorRole} · {user.operatorName} · {timeStr}
            </SessionDetails>
          </SessionInfo>
        </HeaderSide>

        <HeaderSide $side="right">
          <DeliveryStatusBtn
            type="button"
            title="Delivery e retirada"
            onClick={() => setActivePopover(activePopover === 'status' ? null : 'status')}
          >
            <StatusBadgesCol>
              <StatusPill $active={user.is_delivery_active}>
                Delivery {user.is_delivery_active ? 'ON' : 'OFF'}
              </StatusPill>
              <StatusPill $active={user.is_withdrawal_active}>
                Retirada {user.is_withdrawal_active ? 'ON' : 'OFF'}
              </StatusPill>
            </StatusBadgesCol>
          </DeliveryStatusBtn>

          <ConnectionGroup aria-label="Conexões da loja">
            <ConnButton
              type="button"
              title="App de impressão"
              $open={activePopover === 'printer'}
              onClick={() => setActivePopover(activePopover === 'printer' ? null : 'printer')}
            >
              <ConnIconWrap>
                <PrinterIcon size={18} />
                <StatusDot $tone={user.printer_connected ? 'connected' : 'disconnected'} />
              </ConnIconWrap>
            </ConnButton>

            <ConnButton
              type="button"
              title="WhatsApp"
              $open={activePopover === 'wpp'}
              onClick={() => setActivePopover(activePopover === 'wpp' ? null : 'wpp')}
            >
              <ConnIconWrap>
                <WhatsappIcon size={18} />
                <StatusDot $tone={user.wpp_connected ? 'connected' : 'disconnected'} />
              </ConnIconWrap>
              <ConnCount $tone={user.wpp_connected ? 'connected' : 'disconnected'}>
                {user.wpp_connected ? '1/1' : '0/1'}
              </ConnCount>
            </ConnButton>

            <ConnButton
              type="button"
              title="Status da loja no salão"
              $open={activePopover === 'store'}
              onClick={() => setActivePopover(activePopover === 'store' ? null : 'store')}
            >
              <ConnIconWrap>
                <BellServiceIcon size={18} />
                <StatusDot $tone={user.opened ? 'connected' : 'disconnected'} />
              </ConnIconWrap>
            </ConnButton>
          </ConnectionGroup>
        </HeaderSide>

        {activePopover === 'status' && (
          <PopoverCard $right={130}>
            <strong style={{ fontSize: 15, color: '#222222' }}>Recebimento de Pedidos</strong>
            <PopoverRow>
              <span style={{ fontSize: 14, color: '#545454' }}>Delivery</span>
              <Switch
                checked={user.is_delivery_active}
                onChange={() => {
                  updateUser({ is_delivery_active: !user.is_delivery_active });
                  toast.success(`Delivery ${!user.is_delivery_active ? 'ativado' : 'pausado'}`);
                }}
              />
            </PopoverRow>
            <PopoverRow>
              <span style={{ fontSize: 14, color: '#545454' }}>Retirada no balcão</span>
              <Switch
                checked={user.is_withdrawal_active}
                onChange={() => {
                  updateUser({ is_withdrawal_active: !user.is_withdrawal_active });
                  toast.success(`Retirada ${!user.is_withdrawal_active ? 'ativada' : 'pausada'}`);
                }}
              />
            </PopoverRow>
            <Button
              variant="outlined"
              size="medium"
              style={{ width: '100%' }}
              onClick={() => {
                setActivePopover(null);
                navigate(`/delivery/opening-hours?name=${user.name}`);
              }}
            >
              Ajustar horários
            </Button>
          </PopoverCard>
        )}

        {activePopover === 'printer' && (
          <PopoverCard $right={80}>
            <PopoverRow>
              <strong style={{ fontSize: 14, color: '#222222' }}>App de impressão</strong>
              <StatusPill $active={user.printer_connected}>
                {user.printer_connected ? 'Conectado' : 'Desconectado'}
              </StatusPill>
            </PopoverRow>
            <span style={{ fontSize: 12, color: '#545454', lineHeight: '18px' }}>
              O app está recebendo os pedidos da loja. A chave de acesso fica em Cadastros &gt; Impressoras.
            </span>
            <Button
              variant="outlined"
              size="small"
              onClick={() => updateUser({ printer_connected: !user.printer_connected })}
            >
              {user.printer_connected ? 'Simular queda' : 'Reconectar'}
            </Button>
          </PopoverCard>
        )}

        {activePopover === 'wpp' && (
          <PopoverCard $right={40}>
            <PopoverRow>
              <strong style={{ fontSize: 14, color: '#222222' }}>Conexão WhatsApp</strong>
              <StatusPill $active={user.wpp_connected}>
                {user.wpp_connected ? 'Conectado 1/1' : 'Desconectado'}
              </StatusPill>
            </PopoverRow>
            <span style={{ fontSize: 12, color: '#545454', lineHeight: '18px' }}>
              Instância principal ativa para envio automático de status ao cliente e motoboy.
            </span>
            <Button
              variant="outlined"
              size="small"
              onClick={() => updateUser({ wpp_connected: !user.wpp_connected })}
            >
              {user.wpp_connected ? 'Desconectar teste' : 'Reconectar'}
            </Button>
          </PopoverCard>
        )}

        {activePopover === 'store' && (
          <PopoverCard $right={8}>
            <PopoverRow>
              <strong style={{ fontSize: 14, color: '#222222' }}>Loja Aberta</strong>
              <Switch
                checked={user.opened}
                onChange={() => {
                  updateUser({ opened: !user.opened });
                  toast.success(`Loja ${!user.opened ? 'aberta' : 'fechada'}`);
                }}
              />
            </PopoverRow>
            <span style={{ fontSize: 12, color: '#545454', lineHeight: '18px' }}>
              Controla o recebimento de pedidos no cardápio digital e salão.
            </span>
          </PopoverCard>
        )}
      </HeaderBar>

      <Modal open={linksModalOpen} onClose={() => setLinksModalOpen(false)} width="460px">
        <div style={{ padding: '20px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, color: '#222' }}>Links da loja</h2>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#545454' }}>
              Copie um link para divulgar nas redes sociais ou no WhatsApp.
            </p>
          </div>
          <Button variant="text" size="small" icon={<CloseIcon size={18} />} onClick={() => setLinksModalOpen(false)} />
        </div>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { title: 'Delivery', desc: 'Clientes pedem para entrega ou retirada', url: deliveryUrl },
            { title: 'Cardápio só para ver', desc: 'Clientes veem produtos e preços, sem fazer pedidos', url: catalogUrl },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                border: '1px solid #ededed',
                borderRadius: 12,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#222' }}>{item.title}</div>
                <div style={{ fontSize: 12, color: '#545454' }}>{item.desc}</div>
              </div>
              <div
                style={{
                  background: '#f6f6f6',
                  borderRadius: 8,
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 13, color: '#222', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.url}
                </span>
                <Button
                  variant="outlined"
                  size="medium"
                  icon={copiedUrl === item.url ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                  onClick={() => copyLink(item.url)}
                >
                  {copiedUrl === item.url ? 'Copiado' : 'Copiar'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
};
