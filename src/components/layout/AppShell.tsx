import React from 'react';
import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { DeliverySettingsNav } from './DeliverySettingsNav';
import { OperationHeader } from './OperationHeader';
import { Sidebar } from './Sidebar';

const ShellGrid = styled.div`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  position: relative;
  width: 100vw;
  height: 100dvh;
  max-width: 100vw;
  max-height: 100dvh;
  overflow: hidden;
`;

const ContentColumn = styled.div`
  height: 100dvh;
  min-width: 0;
  background-color: #f6f6f6;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const MainScroll = styled.main`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
`;

const DELIVERY_SUBNAV_EXCLUDED = new Set([
  '/delivery/orders',
  '/delivery/scheduled-calendar',
  '/delivery/routes-in-progress',
]);

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDeliverySettingsPage =
    location.pathname.startsWith('/delivery/') &&
    !DELIVERY_SUBNAV_EXCLUDED.has(location.pathname);

  return (
    <ShellGrid>
      <Sidebar />
      <ContentColumn>
        <OperationHeader />
        <MainScroll>
          {isDeliverySettingsPage && (
            <div style={{ padding: '20px 20px 0' }}>
              <DeliverySettingsNav />
            </div>
          )}
          {children}
        </MainScroll>
      </ContentColumn>
    </ShellGrid>
  );
};
