import React, { useState } from 'react';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  ArrowForwardIcon,
  IfoodBadgeIcon,
  LocationIcon,
  PrinterIcon,
  SettingsGearIcon,
  WhatsappIcon,
} from '../../components/icons/TakeatIcons';
import { Button, Switch, UnderlineTabs } from '../../components/ui/Primitives';

export const SettingsCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 20px 32px;
  background: #f6f6f6;
  @media (max-width: 768px) {
    padding: 0 12px 24px;
  }
`;

export const SettingsCard = styled.div`
  background: #ffffff;
  border-radius: 0 0 12px 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FullDivider = styled.div`
  width: 100%;
  height: 1px;
  background: #ededed;
`;

const InputsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 12px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PanelCard = styled.div<{ $radius?: number; $direction?: 'row' | 'column'; $gap?: number }>`
  position: relative;
  background: #f6f6f6;
  border: 1px solid #ededed;
  border-radius: ${({ $radius }) => $radius ?? 12}px;
  padding: 16px;
  display: flex;
  flex-direction: ${({ $direction }) => $direction ?? 'column'};
  gap: ${({ $gap }) => $gap ?? 12}px;
`;

const FieldGroup = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  > span {
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0.15px;
    color: #545454;
    margin: 0;
  }
  input {
    width: 100%;
    height: 40px;
    padding: 10px 16px;
    border-radius: 8px;
    border: 1px solid #c6c6c6;
    background: #ffffff;
    font-size: 14px;
    color: #222222;
  }
`;

const ToggleStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ToggleGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 12px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ToggleCard = styled(PanelCard)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  gap: 12px;
`;

const ToggleTexts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

const ToggleTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  svg {
    flex-shrink: 0;
    color: #545454;
  }
  span {
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 15px;
    line-height: 22px;
    letter-spacing: 0.15px;
    color: #545454;
  }
`;

const ToggleSubtitle = styled.p`
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #545454;
  margin: 0;
`;

const PersonalizationRow = styled.div`
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 16px;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CoverBox = styled.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 298px;
  max-width: 100%;
  height: 220px;
  padding: 24px;
  border: 1px dashed #c6c6c6;
  background: #f6f6f6;
  border-radius: 12px;
  cursor: pointer;
  text-align: center;
  span {
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: 15px;
    line-height: 22px;
    color: #7a7a7a;
  }
`;

const PALETTE_42 = [
  '#F17273', '#ED4345', '#E81416', '#BA1012', '#8B0C0D', '#A82743',
  '#FFC966', '#FFB733', '#FFA500', '#CC8400', '#996300', '#2F1612',
  '#FAEB36', '#C8BC2B', '#968D20', '#AFDB72', '#94CF43', '#79C314',
  '#619C10', '#49750C', '#91B1F1', '#6D97EC', '#487DE7', '#3A64B9',
  '#2B4B8B', '#9386C4', '#6F5EB1', '#4B369D', '#3C2B7E', '#2D205E',
  '#A986C4', '#8D5EB1', '#70369D', '#5A2B7E', '#43205E', '#000000',
  '#1D1B20', '#211F26', '#2B2930', '#36343B',
];

export const DeliveryConfigPage: React.FC = () => {
  const { user, updateUser } = useDashboardStore();
  const [tab, setTab] = useState(0);
  const [timeDelivery, setTimeDelivery] = useState(String(user.time_to_delivery));
  const [timeWithdrawal, setTimeWithdrawal] = useState(String(user.time_to_withdrawal));
  const [minDelivery, setMinDelivery] = useState(String(user.delivery_minimum_price));
  const [minWithdrawal, setMinWithdrawal] = useState(String(user.withdrawal_minimum_price));
  const [primaryColor, setPrimaryColor] = useState('#E81416');
  const [showPromo, setShowPromo] = useState(true);
  const [showCatImages, setShowCatImages] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      time_to_delivery: Number(timeDelivery) || 40,
      time_to_withdrawal: Number(timeWithdrawal) || 20,
      delivery_minimum_price: Number(minDelivery) || 0,
      withdrawal_minimum_price: Number(minWithdrawal) || 0,
    });
    toast.success('Configurações atualizadas com sucesso');
  };

  const renderToggle = (
    icon: React.ReactNode,
    title: string,
    subtitle: string,
    checked: boolean,
    onToggle: () => void
  ) => (
    <ToggleCard>
      <ToggleTexts>
        <ToggleTitleRow>
          {icon}
          <span>{title}</span>
        </ToggleTitleRow>
        <ToggleSubtitle>{subtitle}</ToggleSubtitle>
      </ToggleTexts>
      <Switch checked={checked} onChange={onToggle} color="#2EC9B7" />
    </ToggleCard>
  );

  return (
    <SettingsCardContainer>
      <SettingsCard>
        <UnderlineTabs
          tabs={['Configurações Gerais', 'Personalização']}
          selected={tab}
          onChangeTab={setTab}
        />
        <FullDivider />

        {tab === 0 ? (
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <InputsGrid>
              <PanelCard $radius={12} $direction="column" $gap={12}>
                <FieldGroup>
                  <span>Tempo estimado para entrega (minutos)</span>
                  <input
                    type="number"
                    value={timeDelivery}
                    onChange={(e) => setTimeDelivery(e.target.value)}
                  />
                </FieldGroup>
                <FieldGroup>
                  <span>Tempo estimado para retirada (minutos)</span>
                  <input
                    type="number"
                    value={timeWithdrawal}
                    onChange={(e) => setTimeWithdrawal(e.target.value)}
                  />
                </FieldGroup>
              </PanelCard>

              <PanelCard $radius={12} $direction="column" $gap={12}>
                <FieldGroup>
                  <span>Valor mínimo para delivery (R$)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={minDelivery}
                    onChange={(e) => setMinDelivery(e.target.value)}
                  />
                </FieldGroup>
                <FieldGroup>
                  <span>Valor mínimo para retirada (R$)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={minWithdrawal}
                    onChange={(e) => setMinWithdrawal(e.target.value)}
                  />
                </FieldGroup>
              </PanelCard>
            </InputsGrid>

            <ToggleStack>
              {renderToggle(
                <WhatsappIcon size={22} />,
                'Aviso de aceite via whatsapp',
                'Abre o WhatsApp Web automaticamente quando o pedido for aceito.',
                user.notify_whatsapp,
                () => updateUser({ notify_whatsapp: !user.notify_whatsapp })
              )}
              {renderToggle(
                <SettingsGearIcon size={22} />,
                'Permitir pagamento na retirada',
                'Cliente pode pagar apenas na hora da retirada.',
                user.payment_at_withdrawal,
                () => updateUser({ payment_at_withdrawal: !user.payment_at_withdrawal })
              )}
              {renderToggle(
                <LocationIcon size={22} />,
                'Usar trajeto real para calcular distância',
                'Quando desativado, será usada a distância radial.',
                user.is_distance_by_path,
                () => updateUser({ is_distance_by_path: !user.is_distance_by_path })
              )}
            </ToggleStack>

            <ToggleGrid>
              {renderToggle(
                <SettingsGearIcon size={22} />,
                'Aceitar automaticamente pedidos de delivery',
                'Pedidos não passam pela etapa "Novos Pedidos".',
                user.auto_accept,
                () => updateUser({ auto_accept: !user.auto_accept })
              )}
              {renderToggle(
                <IfoodBadgeIcon size={22} />,
                'Aceitar automaticamente pedidos do iFood',
                'Pedidos não passam pela etapa "Novos Pedidos".',
                user.ifood_auto_accept,
                () => updateUser({ ifood_auto_accept: !user.ifood_auto_accept })
              )}
              {renderToggle(
                <PrinterIcon size={22} />,
                'Impressão automática dos pedidos delivery',
                'Todos os pedidos do delivery serão impressos automaticamente ao serem aceitos.',
                user.auto_print_delivery,
                () => updateUser({ auto_print_delivery: !user.auto_print_delivery })
              )}
              {renderToggle(
                <ArrowForwardIcon size={22} />,
                'CEP obrigatório em Pedidos Delivery',
                'O cliente não poderá fazer o cadastro e finalizar o pedido sem informar o CEP.',
                user.cep_required,
                () => updateUser({ cep_required: !user.cep_required })
              )}
            </ToggleGrid>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
              <Button type="submit" size="large" color="red">
                Salvar alterações
              </Button>
            </div>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <PersonalizationRow>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#545454' }}>
                  Escolha uma cor para personalizar o seu delivery
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16, fontWeight: 600, color: '#666' }}>Cor primária</span>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: primaryColor,
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {PALETTE_42.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setPrimaryColor(hex)}
                      aria-label={`Selecionar cor ${hex}`}
                      style={{
                        cursor: 'pointer',
                        backgroundColor: hex,
                        height: 30,
                        width: 30,
                        borderRadius: 8,
                        border: primaryColor === hex ? '2px solid #000' : '1px solid transparent',
                      }}
                    />
                  ))}
                </div>
              </div>

              <CoverBox>
                <span style={{ fontSize: 32 }}>🖼️</span>
                <span>Escolha uma imagem de capa</span>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={() => toast.success('Imagem de capa atualizada com sucesso')}
                />
              </CoverBox>
            </PersonalizationRow>

            <FullDivider />

            <ToggleCard>
              <ToggleTexts>
                <ToggleTitleRow>
                  <span>Mostrar tela de promoções</span>
                </ToggleTitleRow>
                <ToggleSubtitle>
                  Caso ative, o cliente verá a tela de promoções assim que acessar o delivery.
                </ToggleSubtitle>
              </ToggleTexts>
              <Switch checked={showPromo} onChange={() => setShowPromo((v) => !v)} color="#2EC9B7" />
            </ToggleCard>

            <ToggleCard>
              <ToggleTexts>
                <ToggleTitleRow>
                  <span>Mostrar imagens das categorias</span>
                </ToggleTitleRow>
                <ToggleSubtitle>
                  Quando ativado, as categorias serão exibidas com imagem no cardápio do delivery.
                </ToggleSubtitle>
              </ToggleTexts>
              <Switch checked={showCatImages} onChange={() => setShowCatImages((v) => !v)} color="#2EC9B7" />
            </ToggleCard>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
              <Button size="large" color="red" onClick={() => toast.success('Configurações atualizadas com sucesso')}>
                Salvar alterações
              </Button>
            </div>
          </div>
        )}
      </SettingsCard>
    </SettingsCardContainer>
  );
};
