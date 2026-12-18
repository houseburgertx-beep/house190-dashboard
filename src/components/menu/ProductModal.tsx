import React, { useState } from 'react';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { MenuProduct } from '../../data/mockData';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Button, Checkbox, Modal, UnderlineTabs } from '../ui/Primitives';

const ModalBody = styled.div`
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 164px;
  gap: 16px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const FieldsRow3 = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const FieldsRow4 = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const FieldWrap = styled.label`
  display: flex;
  flex-direction: column;
  gap: 4px;
  span.lbl {
    font-size: 13px;
    font-weight: 600;
    color: #545454;
  }
  input,
  select,
  textarea {
    border: 1px solid #c6c6c6;
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 13px;
    color: #222222;
    background: #ffffff;
    &:focus {
      outline: none;
      border-color: #2ec9b7;
    }
  }
  input,
  select {
    height: 38px;
  }
`;

const PhotoDropzone = styled.label`
  border: 1px dashed #c6c6c6;
  border-radius: 8px;
  background: #fafafa;
  height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  color: #7a7a7a;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  padding: 12px;

  &:hover {
    border-color: #2ec9b7;
    background: #f6f6f6;
  }
`;

const CheckboxesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px 12px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const FooterBar = styled.div`
  padding: 14px 24px 20px;
  border-top: 1px solid #ededed;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ProductModal: React.FC<{
  open: boolean;
  onClose: () => void;
  categoryId: number;
  product?: MenuProduct | null;
}> = ({ open, onClose, categoryId, product }) => {
  const { addMenuProduct } = useDashboardStore();
  const [tab, setTab] = useState(0);
  const [name, setName] = useState(product?.name || '');
  const [attribute, setAttribute] = useState('');
  const [tag, setTag] = useState('');
  const [desc, setDesc] = useState(product?.description || '');
  const [price, setPrice] = useState(product ? String(product.price) : '');
  const [promoPrice, setPromoPrice] = useState('');
  const [deliveryPrice, setDeliveryPrice] = useState(product?.deliveryPrice ? String(product.deliveryPrice) : '');
  const [deliveryPromo, setDeliveryPromo] = useState('');

  const [flags, setFlags] = useState({
    soldOff: false,
    startingPrice: false,
    combo: false,
    byWeight: false,
    customHours: false,
    inPerson: true,
    inDelivery: true,
    scheduling: false,
    serviceTax: true,
    singleChoice: false,
  });

  const toggleFlag = (k: keyof typeof flags) =>
    setFlags((prev) => ({ ...prev, [k]: !prev[k] }));

  const handleSave = () => {
    if (!name.trim()) {
      toast.error('Informe o nome do produto');
      return;
    }
    addMenuProduct(categoryId, {
      name,
      description: desc,
      price: parseFloat(price.replace(',', '.')) || 29.9,
      deliveryPrice: parseFloat(deliveryPrice.replace(',', '.')) || parseFloat(price.replace(',', '.')) || 29.9,
    });
    toast.success('Produto salvo no cardápio!');
    setName('');
    setDesc('');
    setPrice('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} width="960px">
      <div style={{ padding: '18px 24px 0', borderBottom: '1px solid #ededed' }}>
        <UnderlineTabs
          tabs={['Produto', 'Fiscal', 'Estoque', 'Código EAN', 'Impressão e KDS']}
          selected={tab}
          onChangeTab={setTab}
        />
      </div>

      {tab === 0 ? (
        <ModalBody>
          <TopGrid>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <FieldsRow3>
                <FieldWrap>
                  <span className="lbl">Nome</span>
                  <input
                    placeholder="Nome do Produto"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </FieldWrap>
                <FieldWrap>
                  <span className="lbl">Atributo</span>
                  <input
                    placeholder="Dose dupla, sugestão..."
                    value={attribute}
                    onChange={(e) => setAttribute(e.target.value)}
                  />
                </FieldWrap>
                <FieldWrap>
                  <span className="lbl">Tag (Somente Delivery)</span>
                  <select value={tag} onChange={(e) => setTag(e.target.value)}>
                    <option value="">Selecione uma tag</option>
                    <option value="novidade">Novidade</option>
                    <option value="mais_vendido">Mais vendido</option>
                    <option value="vegetariano">Vegetariano</option>
                  </select>
                </FieldWrap>
              </FieldsRow3>

              <FieldWrap>
                <span className="lbl">
                  Descrição <span style={{ color: '#2ec9b7', fontWeight: 500 }}>{desc.length}/800</span>
                </span>
                <textarea
                  rows={4}
                  maxLength={800}
                  placeholder="Descrição do Produto"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </FieldWrap>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <PhotoDropzone>
                <span style={{ fontSize: 28 }}>🖼️</span>
                <span>Adicionar Foto</span>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={() => toast.success('Foto anexada ao produto!')}
                />
              </PhotoDropzone>
              <span style={{ fontSize: 10, color: '#7a7a7a', textAlign: 'center', lineHeight: '14px' }}>
                Tamanho máximo: 3MB
                <br />
                Resolução ideal: 564px x 400px
              </span>
            </div>
          </TopGrid>

          <CheckboxesGrid>
            <Checkbox label="Produto Esgotado" checked={flags.soldOff} onChange={() => toggleFlag('soldOff')} accentColor="#2ec9b7" />
            <Checkbox label='Mostrar "a partir de R$ x,xx"' checked={flags.startingPrice} onChange={() => toggleFlag('startingPrice')} accentColor="#2ec9b7" />
            <Checkbox label="Produto combo" checked={flags.combo} onChange={() => toggleFlag('combo')} accentColor="#2ec9b7" />
            <Checkbox label="Vendido por peso" checked={flags.byWeight} onChange={() => toggleFlag('byWeight')} accentColor="#2ec9b7" />
            <Checkbox label="Horário personalizado" checked={flags.customHours} onChange={() => toggleFlag('customHours')} accentColor="#2ec9b7" />
            <Checkbox label="Disponível no Presencial" checked={flags.inPerson} onChange={() => toggleFlag('inPerson')} accentColor="#2ec9b7" />
            <Checkbox label="Disponível no Delivery" checked={flags.inDelivery} onChange={() => toggleFlag('inDelivery')} accentColor="#2ec9b7" />
            <Checkbox label="Agendamento" checked={flags.scheduling} onChange={() => toggleFlag('scheduling')} accentColor="#2ec9b7" />
            <Checkbox label="Cobrar 10.00% de taxa." checked={flags.serviceTax} onChange={() => toggleFlag('serviceTax')} accentColor="#2ec9b7" />
            <Checkbox label="Escolha única" checked={flags.singleChoice} onChange={() => toggleFlag('singleChoice')} accentColor="#2ec9b7" />
          </CheckboxesGrid>

          <FieldsRow4>
            <FieldWrap>
              <span className="lbl">Preço no Presencial</span>
              <input placeholder="R$ 0,00" value={price} onChange={(e) => setPrice(e.target.value)} />
            </FieldWrap>
            <FieldWrap>
              <span className="lbl">Preço Promo. Presenc.</span>
              <input placeholder="R$ 0,00" value={promoPrice} onChange={(e) => setPromoPrice(e.target.value)} />
            </FieldWrap>
            <FieldWrap>
              <span className="lbl">Preço no Delivery</span>
              <input placeholder="R$ 0,00" value={deliveryPrice} onChange={(e) => setDeliveryPrice(e.target.value)} />
            </FieldWrap>
            <FieldWrap>
              <span className="lbl">Preço Promo. Delivery</span>
              <input placeholder="R$ 0,00" value={deliveryPromo} onChange={(e) => setDeliveryPromo(e.target.value)} />
            </FieldWrap>
          </FieldsRow4>

          <FieldWrap>
            <span className="lbl">Associar categorias de complementos ao seu produto</span>
            <select defaultValue="">
              <option value="">Select...</option>
              <option value="molhos">Molhos Extras</option>
              <option value="adicionais">Adicionais do Burger</option>
              <option value="bebidas">Bebidas Combo</option>
            </select>
          </FieldWrap>
        </ModalBody>
      ) : (
        <ModalBody>
          <div style={{ padding: 24, background: '#f6f6f6', borderRadius: 12, textAlign: 'center', color: '#545454' }}>
            Configurações de <strong>{['Produto', 'Fiscal', 'Estoque', 'Código EAN', 'Impressão e KDS'][tab]}</strong> do item.
          </div>
        </ModalBody>
      )}

      <FooterBar>
        <Button customColor="#ff2c3a" size="large" onClick={onClose}>
          Cancelar
        </Button>
        <Button
          color="green"
          size="large"
          onClick={() => {
            if (tab < 4) setTab(tab + 1);
            else handleSave();
          }}
        >
          {tab === 4 ? 'Salvar' : 'Próximo'}
        </Button>
      </FooterBar>
    </Modal>
  );
};
