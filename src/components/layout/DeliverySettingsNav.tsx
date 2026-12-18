import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  CalendarIcon,
  ClockFilledIcon,
  LocationIcon,
  MotoIcon,
  SettingsGearIcon,
  TicketIcon,
} from '../icons/TakeatIcons';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PageTitle = styled.h1`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 24px;
  color: #545454;
  margin: 0;
`;

const NavBarShell = styled.div`
  position: relative;
  background: #ededed;
  border-radius: 12px 12px 0 0;
  overflow: hidden;
`;

const NavBar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const TabItem = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 12px;
  border: none;
  background: ${({ $active }) => ($active ? '#ffffff' : 'transparent')};
  color: ${({ $active }) => ($active ? '#c8131b' : '#545454')};
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.15s ease, color 0.15s ease;

  svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }

  &:hover {
    color: #c8131b;
  }
`;

const TABS = [
  { key: '/motoboys', label: 'Motoboys', icon: <MotoIcon size={20} />, path: '/delivery/motoboys' },
  { key: '/addresses', label: 'Endereços', icon: <LocationIcon size={20} />, path: '/delivery/addresses' },
  { key: '/opening-hours', label: 'Funcionamento', icon: <ClockFilledIcon size={20} />, path: '/delivery/opening-hours' },
  { key: '/scheduling', label: 'Agendamento', icon: <CalendarIcon size={20} />, path: '/delivery/scheduling' },
  { key: '/coupons', label: 'Cupons', icon: <TicketIcon size={20} />, path: '/delivery/coupons' },
  { key: '/config', label: 'Configurações Gerais', icon: <SettingsGearIcon size={20} />, path: '/delivery/config' },
];

export const DeliverySettingsNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useDashboardStore();

  return (
    <Wrapper>
      <PageTitle>Configurações Delivery</PageTitle>
      <NavBarShell>
        <NavBar role="tablist">
          {TABS.map((t) => {
            const active = location.pathname.startsWith(t.path);
            return (
              <TabItem
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                $active={active}
                onClick={() => navigate(`${t.path}?name=${user.name}`)}
              >
                {t.icon}
                {t.label}
              </TabItem>
            );
          })}
        </NavBar>
      </NavBarShell>
    </Wrapper>
  );
};
