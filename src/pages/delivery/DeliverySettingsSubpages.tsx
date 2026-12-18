import React, { useState } from 'react';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  EditIcon,
  FilterListIcon,
  LocationIcon,
  PlusIcon,
  TrashIcon,
} from '../../components/icons/TakeatIcons';
import { Button, Modal, Switch, UnderlineTabs } from '../../components/ui/Primitives';
import { SettingsCard, SettingsCardContainer } from './DeliveryConfigPage';

const TableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid #ededed;
  border-radius: 12px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: 'Poppins', sans-serif;

  thead th {
    background: #ededed;
    color: #222222;
    font-size: 14px;
    font-weight: 600;
    height: 40px;
    padding: 8px 14px;
    text-align: left;
  }

  tbody td {
    padding: 12px 14px;
    border-top: 1px solid #ededed;
    font-size: 14px;
    color: #222222;
  }
`;

const CalendarGrid = styled.div`
  width: 100%;
  min-width: 820px;
  border: 1px solid #c6c6c6;
  border-radius: 8px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 52px repeat(7, 1fr);
`;

const DayHeader = styled.div`
  text-align: center;
  padding: 10px 4px;
  font-size: 12px;
  font-weight: 500;
  color: #222222;
  border-bottom: 1px solid #c6c6c6;
  border-left: 1px solid #c6c6c6;
  background: #ffffff;
`;

const HourCell = styled.div`
  height: 42px;
  border-bottom: 1px solid #ededed;
  border-left: 1px solid #c6c6c6;
  padding: 3px;
  position: relative;
`;

export const DeliveryMotoboysPage: React.FC = () => {
  const { motoboys, addMotoboy, toggleMotoboy } = useDashboardStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [plate, setPlate] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMotoboy({ name, phone: phone || '(27) 99999-0000', plate, active: true, dailyRate: 70, kmRate: 1.5 });
    setName('');
    setPhone('');
    setPlate('');
    setModalOpen(false);
    toast.success('Motoboy cadastrado!');
  };

  return (
    <SettingsCardContainer>
      <SettingsCard>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#222' }}>Motoboys</h2>
            <p style={{ margin: '2px 0 0', fontSize: 14, color: '#545454' }}>
              Gerencie sua frota de entregadores e acertos diários
            </p>
          </div>
          <Button size="large" icon={<PlusIcon size={18} />} onClick={() => setModalOpen(true)}>
            Novo Motoboy
          </Button>
        </div>

        <TableWrap>
          <StyledTable>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Placa</th>
                <th>Entregas Hoje</th>
                <th>Diária</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {motoboys.map((m) => (
                <tr key={m.id}>
                  <td><strong>{m.name}</strong></td>
                  <td>{m.phone}</td>
                  <td>{m.plate || '-'}</td>
                  <td>{m.deliveriesToday}</td>
                  <td>R$ {m.dailyRate.toFixed(2).replace('.', ',')}</td>
                  <td>
                    <Switch checked={m.active} onChange={() => toggleMotoboy(m.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>
      </SettingsCard>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} width="420px">
        <form onSubmit={handleAdd} style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Cadastrar Motoboy</h3>
          <input placeholder="Nome completo *" value={name} onChange={(e) => setName(e.target.value)} style={inpStyle} />
          <input placeholder="Telefone WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} style={inpStyle} />
          <input placeholder="Placa (opcional)" value={plate} onChange={(e) => setPlate(e.target.value)} style={inpStyle} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button variant="outlined" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button type="submit" color="green">Salvar</Button>
          </div>
        </form>
      </Modal>
    </SettingsCardContainer>
  );
};

export const DeliveryAddressesPage: React.FC = () => {
  const { areas, toggleArea, updateAreaFee } = useDashboardStore();
  const [byDistance, setByDistance] = useState(false);

  return (
    <SettingsCardContainer>
      <SettingsCard>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, paddingBottom: 12, borderBottom: '1px solid #ededed', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#222' }}>
              Configuração de Locais de Entrega
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 14, color: '#545454' }}>
              Cadastre as áreas onde seu estabelecimento realiza entregas. Você pode definir locais por raio, desenhando áreas no mapa ou cadastrando manualmente regiões e bairros.
            </p>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: 8, background: '#f6f6f6', borderRadius: 12, fontSize: 14, fontWeight: 500, color: '#222' }}>
            <Switch checked={byDistance} onChange={() => setByDistance((v) => !v)} />
            Ativar entrega por raio ou área no mapa
          </label>
        </div>

        <TableWrap>
          <StyledTable>
            <thead>
              <tr>
                <th>Bairro</th>
                <th>Cidade</th>
                <th>Tempo Estimado</th>
                <th>Taxa (R$)</th>
                <th>Ativo</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((a) => (
                <tr key={a.id}>
                  <td><strong>{a.neighborhood}</strong></td>
                  <td>{a.city}</td>
                  <td>{a.estimatedMinutes} min</td>
                  <td>
                    <input
                      type="number"
                      step="0.5"
                      value={a.fee}
                      onChange={(e) => updateAreaFee(a.id, Number(e.target.value))}
                      style={{ width: 90, height: 34, borderRadius: 8, border: '1px solid #c6c6c6', padding: '0 8px' }}
                    />
                  </td>
                  <td>
                    <Switch checked={a.active} onChange={() => toggleArea(a.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>
      </SettingsCard>
    </SettingsCardContainer>
  );
};

export const DeliveryOpeningHoursPage: React.FC = () => {
  const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const hours = ['09h', '11h', '13h', '15h', '17h', '19h', '21h', '23h'];

  return (
    <SettingsCardContainer>
      <SettingsCard>
        <div>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#222' }}>Funcionamento</h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#545454' }}>
            Defina os horários de funcionamento do seu delivery
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 18 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
              <span style={{ width: 24, height: 24, borderRadius: 4, background: '#e5a1a4' }} />
              Horário Delivery
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
              <span style={{ width: 24, height: 24, borderRadius: 4, background: '#ffebc8' }} />
              Horário Retirada
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="outlined" size="large" icon={<FilterListIcon size={18} />} disabled>
              Filtrar
            </Button>
            <Button size="large" icon={<PlusIcon size={18} />} onClick={() => toast.success('Turno adicionado!')}>
              Adicionar Horário
            </Button>
          </div>
        </div>

        <div style={{ width: '100%', overflowX: 'auto' }}>
          <CalendarGrid>
            <div style={{ borderBottom: '1px solid #c6c6c6' }} />
            {days.map((d) => (
              <DayHeader key={d}>{d}</DayHeader>
            ))}
            {hours.map((h, hIdx) => (
              <React.Fragment key={h}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#545454', padding: '8px 4px', textAlign: 'right', borderBottom: '1px solid #ededed' }}>
                  {h}
                </div>
                {days.map((d, dIdx) => {
                  const isOpen = hIdx >= 1 && hIdx <= 6 && dIdx !== 1;
                  return (
                    <HourCell key={`${h}-${d}`}>
                      {isOpen && hIdx === 1 && (
                        <div
                          style={{
                            position: 'absolute',
                            top: 4,
                            left: 4,
                            right: 4,
                            height: 205,
                            borderRadius: 6,
                            background: '#e5a1a4',
                            padding: 6,
                            fontSize: 11,
                            fontWeight: 600,
                            color: '#610206',
                            zIndex: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>Delivery</span>
                          <span>11h - 23h</span>
                        </div>
                      )}
                      {isOpen && hIdx === 2 && (
                        <div
                          style={{
                            position: 'absolute',
                            top: 6,
                            right: 6,
                            width: '44%',
                            height: 120,
                            borderRadius: 6,
                            background: '#ffebc8',
                            padding: 6,
                            fontSize: 10,
                            fontWeight: 600,
                            color: '#99670f',
                            zIndex: 3,
                          }}
                        >
                          Retirada 11h-22h
                        </div>
                      )}
                    </HourCell>
                  );
                })}
              </React.Fragment>
            ))}
          </CalendarGrid>
        </div>
      </SettingsCard>
    </SettingsCardContainer>
  );
};

export const DeliveryCouponsPage: React.FC = () => {
  const { coupons, toggleCoupon, addCoupon } = useDashboardStore();
  const [couponTab, setCouponTab] = useState(0);
  const [code, setCode] = useState('');
  const [value, setValue] = useState('10');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    addCoupon({
      code: code.toUpperCase().trim(),
      type: 'percent',
      value: Number(value) || 10,
      minOrder: 40,
      maxUses: 100,
      active: true,
    });
    setCode('');
    toast.success('Cupom criado!');
  };

  const filteredCoupons = coupons.filter((c) => {
    if (couponTab === 0) return c.active && c.used < c.maxUses;
    if (couponTab === 1) return !c.active && c.used < c.maxUses;
    return c.used >= c.maxUses;
  });

  return (
    <SettingsCardContainer>
      <SettingsCard>
        <div>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#222' }}>Cupons</h2>
          <p style={{ margin: '2px 0 0', fontSize: 14, color: '#545454' }}>Crie e gerencie cupons de desconto.</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, borderBottom: '1px solid #ededed', paddingBottom: 8 }}>
          <UnderlineTabs tabs={['Ativos', 'Inativos', 'Expirados']} selected={couponTab} onChangeTab={setCouponTab} />
          <form onSubmit={handleCreate} style={{ display: 'flex', gap: 8 }}>
            <input placeholder="CÓDIGO" value={code} onChange={(e) => setCode(e.target.value)} style={{ ...inpStyle, width: 140 }} />
            <input type="number" placeholder="% desc." value={value} onChange={(e) => setValue(e.target.value)} style={{ ...inpStyle, width: 90 }} />
            <Button type="submit" size="large" icon={<PlusIcon size={18} />}>Criar Cupom</Button>
          </form>
        </div>

        <TableWrap>
          <StyledTable>
            <thead>
              <tr>
                <th>Código</th>
                <th>Desconto</th>
                <th>Pedido Mínimo</th>
                <th>Utilizações</th>
                <th>Ativo</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoupons.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.code}</strong></td>
                  <td>{c.type === 'percent' ? `${c.value}%` : `R$ ${c.value.toFixed(2).replace('.', ',')}`}</td>
                  <td>R$ {c.minOrder.toFixed(2).replace('.', ',')}</td>
                  <td>{c.used} / {c.maxUses}</td>
                  <td><Switch checked={c.active} onChange={() => toggleCoupon(c.id)} /></td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>
      </SettingsCard>
    </SettingsCardContainer>
  );
};

export const DeliverySchedulingPage: React.FC = () => {
  const [enabled, setEnabled] = useState(true);
  const [intervalMin, setIntervalMin] = useState('30');
  return (
    <SettingsCardContainer>
      <SettingsCard>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#222' }}>Agendamento de Pedidos</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, border: '1px solid #ededed', borderRadius: 12 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Permitir pedidos agendados</div>
            <div style={{ fontSize: 12, color: '#545454' }}>Clientes escolhem data e janela de horário na finalização</div>
          </div>
          <Switch checked={enabled} onChange={() => setEnabled((v) => !v)} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>Intervalo das janelas (minutos):</span>
          <input value={intervalMin} onChange={(e) => setIntervalMin(e.target.value)} style={{ ...inpStyle, width: 100 }} />
          <Button color="green" onClick={() => toast.success('Configuração de agendamento salva!')}>Salvar</Button>
        </div>
      </SettingsCard>
    </SettingsCardContainer>
  );
};

export const DeliveryRoutesPage: React.FC = () => {
  const { orders, motoboys } = useDashboardStore();
  const ongoing = orders.filter((o) => o.basket.order_status === 'ongoing');

  return (
    <div style={{ padding: 20, height: 'calc(100vh - 48px)', display: 'grid', gridTemplateColumns: '360px 1fr', gap: 16 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #ededed', display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#222' }}>Rotas em andamento</h2>
        {ongoing.length === 0 ? (
          <span style={{ fontSize: 13, color: '#7a7a7a' }}>Nenhuma rota em trânsito no momento.</span>
        ) : (
          ongoing.map((o) => (
            <div key={o.basket.id} style={{ border: '1px solid #ededed', borderRadius: 10, padding: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>Pedido #{o.attendance_password}</strong>
                <span style={{ fontSize: 12, color: '#01afff', fontWeight: 600 }}>Em Rota</span>
              </div>
              <span style={{ fontSize: 13, color: '#222' }}>{o.buyer.name}</span>
              <span style={{ fontSize: 12, color: '#545454' }}>
                {o.buyer.delivery_address.street}, {o.buyer.delivery_address.number} — {o.buyer.delivery_address.neighborhood}
              </span>
              <span style={{ fontSize: 12, color: '#1d9688', fontWeight: 600 }}>
                Motoboy: {o.motoboy?.name || motoboys[0]?.name}
              </span>
            </div>
          ))
        )}
      </div>

      <div style={{ position: 'relative', background: '#eaeff2', borderRadius: 12, border: '1px solid #ededed', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            background: '#ffffff',
            borderRadius: 12,
            padding: '10px 14px',
            boxShadow: '0 0 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.14)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <LocationIcon size={20} style={{ color: '#c8131b' }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#222' }}>
            Vila Velha / ES — {ongoing.length} entrega(s) ativa(s)
          </span>
        </div>
        <div style={{ textAlign: 'center', color: '#545454' }}>
          <LocationIcon size={42} style={{ color: '#01afff' }} />
          <div style={{ fontWeight: 600, fontSize: 15, marginTop: 8 }}>Mapa de Roteirização</div>
          <div style={{ fontSize: 13 }}>Integração Leaflet / Google Maps Tiles pronta para coordenadas ao vivo</div>
        </div>
      </div>
    </div>
  );
};

const inpStyle: React.CSSProperties = {
  height: 40,
  borderRadius: 8,
  border: '1px solid #7a7a7a',
  padding: '0 12px',
  fontSize: 14,
};
