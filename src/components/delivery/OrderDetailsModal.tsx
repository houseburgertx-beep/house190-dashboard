import React, { useState } from 'react';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { DeliveryOrder } from '../../data/mockData';
import { useDashboardStore } from '../../store/useDashboardStore';
import { CloseIcon, PrinterIcon, TrashIcon } from '../icons/TakeatIcons';
import { Button, Modal } from '../ui/Primitives';

const StepTrack = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 16px 0 8px;
`;

const StepNode = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 72px;
`;

const StepCircle = styled.div<{ $active: boolean }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ $active }) => ($active ? '#2ec9b7' : '#ededed')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#7a7a7a')};
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StepLine = styled.div<{ $active: boolean }>`
  flex: 1;
  height: 3px;
  background: ${({ $active }) => ($active ? '#2ec9b7' : '#ededed')};
  margin-bottom: 32px;
`;

const SectionBox = styled.div`
  border: 1px solid #ededed;
  border-radius: 12px;
  padding: 14px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ReceiptPaper = styled.pre`
  margin: 0;
  padding: 14px;
  background: #fffdf5;
  border: 1px dashed #c6c6c6;
  border-radius: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 1.5;
  color: #222222;
  white-space: pre-wrap;
`;

const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;
const fmtTime = (iso?: string | null) => {
  if (!iso) return '--';
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

export const OrderDetailsModal: React.FC<{
  order: DeliveryOrder | null;
  onClose: () => void;
  onCancel: (o: DeliveryOrder) => void;
}> = ({ order, onClose, onCancel }) => {
  const { addPayment, advanceOrderStatus } = useDashboardStore();
  const [payMethod, setPayMethod] = useState('PIX');
  const [payValue, setPayValue] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);

  if (!order) return null;

  const statusIdx =
    order.basket.order_status === 'pending'
      ? 0
      : order.basket.order_status === 'accepted' || order.basket.order_status === 'ready'
      ? 1
      : order.basket.order_status === 'ongoing'
      ? 2
      : 3;

  const paidSum = order.payments.reduce((acc, p) => acc + p.value, 0);
  const remaining = Math.max(0, order.total_delivery_price - paidSum);

  const handleAddPayment = () => {
    const val = parseFloat((payValue || String(remaining)).replace(',', '.'));
    if (!val || val <= 0) return;
    addPayment(order.basket.id, payMethod, val);
    setPayValue('');
    toast.success('Pagamento inserido com sucesso!');
  };

  return (
    <Modal open={!!order} onClose={onClose} width="650px">
      <div
        style={{
          padding: '20px 24px 12px',
          borderBottom: '1px solid #ededed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 18, fontWeight: 600, color: '#222' }}>
            {order.with_withdrawal ? 'Retirada' : 'Delivery'} — Pedido #{order.basket.basket_id} / Senha{' '}
            {order.attendance_password}
          </div>
          <div style={{ fontSize: 13, color: '#545454' }}>
            {order.buyer.name} · {order.buyer.phone} · {order.buyer_order_count}º Pedido deste cliente
          </div>
        </div>
        <Button variant="text" size="small" icon={<CloseIcon size={20} />} onClick={onClose} />
      </div>

      <div style={{ padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {order.basket.order_status !== 'canceled' && (
          <StepTrack>
            <StepNode>
              <StepCircle $active={statusIdx >= 0}>1</StepCircle>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#222' }}>Feito</span>
              <span style={{ fontSize: 11, color: '#545454' }}>{fmtTime(order.basket.start_time)}</span>
            </StepNode>
            <StepLine $active={statusIdx >= 1} />
            <StepNode>
              <StepCircle $active={statusIdx >= 1}>2</StepCircle>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#222' }}>Confirmado</span>
              <span style={{ fontSize: 11, color: '#545454' }}>{fmtTime(order.accepted_at)}</span>
            </StepNode>
            <StepLine $active={statusIdx >= 2} />
            <StepNode>
              <StepCircle $active={statusIdx >= 2}>3</StepCircle>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#222' }}>Despachado</span>
              <span style={{ fontSize: 11, color: '#545454' }}>{fmtTime(order.ready_at)}</span>
            </StepNode>
            <StepLine $active={statusIdx >= 3} />
            <StepNode>
              <StepCircle $active={statusIdx >= 3}>4</StepCircle>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#222' }}>Entregue</span>
              <span style={{ fontSize: 11, color: '#545454' }}>
                {fmtTime(order.ifood_delivery_time)}
              </span>
            </StepNode>
          </StepTrack>
        )}

        <SectionBox>
          <strong style={{ fontSize: 14, color: '#222' }}>Endereço e Entrega</strong>
          {order.with_withdrawal ? (
            <span style={{ fontSize: 13, color: '#545454' }}>Retirada no balcão da loja</span>
          ) : (
            <span style={{ fontSize: 13, color: '#222' }}>
              {order.buyer.delivery_address.street}, {order.buyer.delivery_address.number}
              {order.buyer.delivery_address.complement ? ` - ${order.buyer.delivery_address.complement}` : ''}
              <br />
              {order.buyer.delivery_address.neighborhood} · {order.buyer.delivery_address.city} · CEP{' '}
              {order.buyer.delivery_address.zip_code}
            </span>
          )}
          {order.buyer.observation && (
            <div style={{ fontSize: 12, background: '#fff8eb', color: '#99670f', padding: '6px 10px', borderRadius: 8 }}>
              Observação do cliente: {order.buyer.observation}
            </div>
          )}
        </SectionBox>

        <SectionBox>
          <strong style={{ fontSize: 14, color: '#222' }}>Itens do Pedido</strong>
          {order.items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                paddingBottom: 6,
                borderBottom: '1px solid #f6f6f6',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: '#222' }}>
                  {item.qty}x {item.name}
                </div>
                {item.complements?.map((c, idx) => (
                  <div key={idx} style={{ fontSize: 12, color: '#545454', paddingLeft: 10 }}>
                    + {c.qty}x {c.name} ({fmt(c.price)})
                  </div>
                ))}
                {item.obs && (
                  <div style={{ fontSize: 12, color: '#c8131b', paddingLeft: 10 }}>Obs: {item.obs}</div>
                )}
              </div>
              <strong style={{ fontSize: 13, color: '#222' }}>
                {fmt(item.qty * item.unitPrice)}
              </strong>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#545454' }}>
            <span>Taxa de entrega</span>
            <span>{fmt(order.delivery_tax)}</span>
          </div>
          {order.discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#1d9688' }}>
              <span>Desconto</span>
              <span>- {fmt(order.discount)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700, color: '#222' }}>
            <span>Total</span>
            <span>{fmt(order.total_delivery_price)}</span>
          </div>
        </SectionBox>

        <SectionBox>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 14, color: '#222' }}>Pagamentos</strong>
            <span style={{ fontSize: 12, color: '#545454' }}>Forma prevista: {order.intended_payment_method}</span>
          </div>
          {order.payments.map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#222' }}>
              <span>{p.method}</span>
              <strong>{fmt(p.value)}</strong>
            </div>
          ))}
          {remaining > 0.01 && order.basket.order_status !== 'canceled' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
              <select
                value={payMethod}
                onChange={(e) => setPayMethod(e.target.value)}
                style={{
                  height: 36,
                  borderRadius: 8,
                  border: '1px solid #7a7a7a',
                  padding: '0 10px',
                  fontSize: 13,
                }}
              >
                <option value="PIX">PIX</option>
                <option value="Dinheiro">Dinheiro</option>
                <option value="Cartão de Crédito">Cartão de Crédito</option>
                <option value="Cartão de Débito">Cartão de Débito</option>
              </select>
              <input
                type="text"
                placeholder={`R$ ${remaining.toFixed(2).replace('.', ',')}`}
                value={payValue}
                onChange={(e) => setPayValue(e.target.value)}
                style={{
                  height: 36,
                  width: 120,
                  borderRadius: 8,
                  border: '1px solid #7a7a7a',
                  padding: '0 10px',
                  fontSize: 13,
                }}
              />
              <Button color="green" size="medium" onClick={handleAddPayment}>
                Lançar pagamento
              </Button>
            </div>
          )}
        </SectionBox>

        {showReceipt && (
          <ReceiptPaper>
            {`================================\n${order.brand.fantasy_name.toUpperCase()}\nPEDIDO #${order.attendance_password} (${order.sales_channel})\n--------------------------------\nCliente: ${order.buyer.name}\nTel: ${order.buyer.phone}\n${
              order.with_withdrawal
                ? 'RETIRADA NO BALCAO'
                : `${order.buyer.delivery_address.street}, ${order.buyer.delivery_address.number} - ${order.buyer.delivery_address.neighborhood}`
            }\n--------------------------------\n${order.items
              .map((i) => `${i.qty}x ${i.name} .... ${fmt(i.qty * i.unitPrice)}`)
              .join('\n')}\n--------------------------------\nEntrega: ${fmt(order.delivery_tax)}\nTOTAL: ${fmt(order.total_delivery_price)}\nPagamento: ${order.intended_payment_method}\n================================`}
          </ReceiptPaper>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button
              variant="outlined"
              color="primary"
              icon={<PrinterIcon size={18} />}
              onClick={() => {
                setShowReceipt((v) => !v);
                toast.success('Comanda preparada para impressão');
              }}
            >
              {showReceipt ? 'Ocultar Cupom' : 'Imprimir Comanda'}
            </Button>
            {order.basket.order_status !== 'canceled' && order.basket.order_status !== 'delivered' && (
              <Button
                variant="outlined"
                color="red"
                icon={<TrashIcon size={16} />}
                onClick={() => {
                  onClose();
                  onCancel(order);
                }}
              >
                Cancelar
              </Button>
            )}
          </div>
          {order.basket.order_status !== 'delivered' && order.basket.order_status !== 'canceled' && (
            <Button
              color="green"
              onClick={() => {
                advanceOrderStatus(order.basket.id);
                toast.success('Status do pedido atualizado!');
                onClose();
              }}
            >
              Avançar Etapa
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
