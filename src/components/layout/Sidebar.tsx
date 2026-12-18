import React, { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { useDashboardStore } from '../../store/useDashboardStore';
import {
  ChevronDownIcon,
  CloseIcon,
  GridMoreIcon,
  HelpIcon,
  IdCardIcon,
  LogoutIcon,
  MenuIcon,
  MenuOpenIcon,
  MotoIcon,
  SearchIcon,
  UtensilsIcon,
} from '../icons/TakeatIcons';
import { SearchInput } from '../ui/Primitives';

interface SubItem {
  text: string;
  path: string;
}

interface MenuCategoryItem {
  text: string;
  path: string;
  icon: React.ReactNode;
  subitems?: SubItem[];
  barPosition?: 'footer';
  onClick?: () => void;
}

const SidebarContainer = styled.nav<{ $open: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({ $open }) => ($open ? '224px' : '64px')};
  flex-shrink: 0;
  height: 100dvh;
  padding: 8px 8px 12px;
  align-items: center;
  gap: 8px;
  background-color: #ffffff;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 1px 2px 0px #00000024;
  overflow-y: auto;
  overflow-x: hidden;
  transition: width 0.3s;
  z-index: 999;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const ProfileHeader = styled.div<{ $open: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding-bottom: 8px;
  border-bottom: 1px solid #f6f6f6;

  svg {
    font-size: 24px;
    fill: #c8131b;
    flex-shrink: 0;
  }

  span.store-name {
    flex-grow: 1;
    display: none;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #222222;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0.1px;
  }

  ${({ $open }) =>
    $open &&
    css`
      flex-direction: row-reverse;
      justify-content: space-between;
      span.store-name {
        display: -webkit-box;
      }
    `}
`;

const ToggleButton = styled.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: none;
  background: transparent;
  border-radius: 8px;
  color: #c8131b;

  &:hover {
    background-color: #f6f6f6;
  }
  &:active {
    background-color: rgba(229, 161, 164, 0.38);
  }
`;

const AvatarCircle = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 2px solid transparent;
  background: linear-gradient(135deg, #c8131b 0%, #94090f 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.3s;
  user-select: none;

  &:hover {
    border-color: #c8131b;
  }
`;

const SidebarBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  flex-grow: 1;
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const SidebarFooter = styled.div`
  justify-self: flex-end;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #f6f6f6;
  width: 100%;
`;

const SearchSlot = styled.div<{ $open: boolean }>`
  position: relative;
  width: 100%;
  height: ${({ $open }) => ($open ? '40px' : '48px')};
  padding: ${({ $open }) => ($open ? '0' : '8px')};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  border-radius: 8px;
  cursor: pointer;

  ${({ $open }) =>
    !$open &&
    css`
      svg {
        font-size: 24px;
        fill: #c8131b;
      }
      &:hover {
        background-color: #f6f6f6;
      }
    `}
`;

const ItemWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 100%;
    height: 16px;
    background-color: transparent;
    z-index: 0;
  }
`;

const NavItemButton = styled.button<{
  $open: boolean;
  $selected: boolean;
  $catOpen: boolean;
}>`
  position: relative;
  width: 100%;
  height: ${({ $open }) => ($open ? 'unset' : '48px')};
  padding: 8px;
  border: none;
  background: transparent;
  display: flex;
  flex-direction: ${({ $open }) => ($open ? 'row' : 'column')};
  justify-content: center;
  align-items: center;
  gap: ${({ $open }) => ($open ? '8px' : '2px')};
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;

  svg {
    font-size: 24px;
    fill: #c8131b;
    color: #c8131b;
    flex-shrink: 0;
  }

  svg.chevron {
    font-size: 18px;
    fill: #545454;
    color: #545454;
    transition: transform 0.3s;
    ${({ $catOpen }) => $catOpen && 'transform: rotateX(180deg);'}
  }

  span {
    color: #222222;
    font-family: 'Poppins', sans-serif;
    font-size: ${({ $open }) => ($open ? '14px' : '8px')};
    font-weight: 600;
    line-height: ${({ $open }) => ($open ? '20px' : '12px')};
    text-align: ${({ $open }) => ($open ? 'left' : 'center')};
    ${({ $open }) => $open && 'flex-grow: 1;'}
    white-space: nowrap;
  }

  &:hover {
    background-color: #f6f6f6;
  }

  &:active {
    background-color: rgba(229, 161, 164, 0.38);
  }

  ${({ $selected }) =>
    $selected &&
    css`
      background-color: #c8131b !important;
      span {
        color: #ffffff;
      }
      svg,
      svg.chevron {
        fill: #ffffff;
        color: #ffffff;
      }
    `}
`;

const SubitemsAccordion = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow: hidden;
`;

const SubitemLink = styled.button<{ $active?: boolean; $indent?: boolean }>`
  display: flex;
  align-items: center;
  border: none;
  background: ${({ $active }) => ($active ? 'rgba(229, 161, 164, 0.38)' : 'transparent')};
  margin-left: ${({ $indent }) => ($indent ? '32px' : '0')};
  padding: 8px;
  border-radius: 8px;
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f6f6f6;
  }
`;

const PortalWrap = styled.div<{ $top: number; $left: number; $maxHeight: number; $arrowTop: number }>`
  z-index: 9999;
  position: fixed;
  top: ${({ $top }) => $top}px;
  left: ${({ $left }) => $left}px;
  max-height: ${({ $maxHeight }) => $maxHeight}px;
  padding-left: 20px;
  max-width: 300px;

  &::after {
    content: '';
    position: absolute;
    top: ${({ $arrowTop }) => $arrowTop}px;
    left: 12px;
    width: 0;
    height: 0;
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-right: 8px solid #ffffff;
    filter: drop-shadow(-2px 0px 1px rgba(0, 0, 0, 0.1));
  }
`;

const PortalCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 175px;
  width: fit-content;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 2px 4px 0px #00000024;
`;

const PortalTitle = styled.span`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid #ededed;
  color: #c8131b;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
`;

const PortalList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  max-height: 60vh;
`;

export const Sidebar: React.FC = () => {
  const { sidebarOpen, toggleSidebar, user, logout } = useDashboardStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [categoryOpen, setCategoryOpen] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [hoveredItem, setHoveredItem] = useState<{
    title: string;
    subitems: SubItem[];
    rect: DOMRect;
  } | null>(null);
  const [searchPortalOpen, setSearchPortalOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const go = (path: string) => {
    navigate(`${path}?name=${user.name}`);
    setHoveredItem(null);
    setSearchPortalOpen(false);
  };

  const categories: MenuCategoryItem[] = useMemo(
    () => [
      {
        text: 'Operação',
        path: '/operation',
        icon: <UtensilsIcon size={24} />,
        subitems: [
          { text: 'Mesa / Balcão', path: '/operation' },
          { text: 'Reservas', path: '/reservations' },
          { text: 'Caixa', path: '/operation/opening-box' },
          { text: 'Comandas', path: '/operation/bills' },
          { text: 'KDS', path: '/kitchen' },
        ],
      },
      {
        text: 'Delivery',
        path: '/delivery',
        icon: <MotoIcon size={24} />,
        subitems: [
          { text: 'Pedidos', path: '/delivery/orders' },
          { text: 'Rotas em andamento', path: '/delivery/routes-in-progress' },
          { text: 'Horário de funcionamento', path: '/delivery/opening-hours' },
          { text: 'Endereços', path: '/delivery/addresses' },
          { text: 'Agendamento', path: '/delivery/scheduling' },
          { text: 'Cupons', path: '/delivery/coupons' },
          { text: 'Motoboys', path: '/delivery/motoboys' },
          { text: 'Configurações', path: '/delivery/config' },
        ],
      },
      {
        text: 'Cadastros',
        path: '/register',
        icon: <IdCardIcon size={24} />,
        subitems: [
          { text: 'Cardápio', path: '/register/menu' },
          { text: 'Estoque', path: '/register/stock' },
          { text: 'Códigos PDV (Integrações)', path: '/register/integracoes' },
          { text: 'Vínculos Fiscais', path: '/register/fiscal' },
          { text: 'Garçons', path: '/register/waiters' },
          { text: 'Usuários', path: '/register/users' },
          { text: 'Impressoras e outros', path: '/register/printers' },
          { text: 'Mesas e Comandas', path: '/register/tables' },
          { text: 'Notas Emitidas', path: '/fiscal/issued' },
        ],
      },
      {
        text: 'Ver mais',
        path: '/search',
        icon: <GridMoreIcon size={24} />,
        onClick: () => go('/search'),
      },
      {
        text: 'Ajuda',
        path: '/help',
        icon: <HelpIcon size={24} />,
        barPosition: 'footer',
        onClick: () => go('/help'),
      },
      {
        text: 'Sair',
        path: '/logout',
        icon: <LogoutIcon size={24} />,
        barPosition: 'footer',
        onClick: logout,
      },
    ],
    [user.name]
  );

  const profileSubitems: SubItem[] = [
    { text: 'Editar meu negócio', path: '/profile/info' },
    { text: 'Alterar perfil da conta', path: '/profile/user-profile' },
    { text: 'Tarefas', path: '/profile/tasks' },
  ];

  const allFlatItems = useMemo(
    () =>
      categories.flatMap((c) =>
        c.subitems ? c.subitems : c.barPosition ? [] : [{ text: c.text, path: c.path }]
      ),
    [categories]
  );

  const filteredFlat = allFlatItems.filter((i) =>
    i.text.toLowerCase().includes(searchText.toLowerCase())
  );

  const currentSection = '/' + (location.pathname.split('/')[1] || '');
  const bodyItems = categories.filter((c) => !c.barPosition);
  const footerItems = categories.filter((c) => c.barPosition === 'footer');

  const initials =
    user.fantasy_name
      .split(' ')
      .filter((w) => w.length > 2)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'CP';

  return (
    <SidebarContainer $open={sidebarOpen} role="navigation" aria-label="Menu principal">
      <ProfileHeader $open={sidebarOpen}>
        <ToggleButton
          type="button"
          onClick={toggleSidebar}
          aria-label={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {sidebarOpen ? <MenuOpenIcon size={24} /> : <MenuIcon size={24} />}
        </ToggleButton>
        {sidebarOpen && <span className="store-name">{user.fantasy_name}</span>}
        <div
          style={{ height: 50, display: 'flex', alignItems: 'center' }}
          onMouseEnter={(e) => {
            if (!sidebarOpen) {
              setHoveredItem({
                title: user.fantasy_name,
                subitems: profileSubitems,
                rect: e.currentTarget.getBoundingClientRect(),
              });
            }
          }}
          onMouseLeave={() => !sidebarOpen && setHoveredItem(null)}
          onClick={() => go('/profile/info')}
        >
          <AvatarCircle title={user.fantasy_name}>{initials}</AvatarCircle>
        </div>
      </ProfileHeader>

      <SidebarBody>
        <SearchSlot
          ref={searchRef}
          $open={sidebarOpen}
          onMouseEnter={() => {
            if (!sidebarOpen) setSearchPortalOpen(true);
          }}
          onMouseLeave={() => {
            if (!sidebarOpen) setSearchPortalOpen(false);
          }}
        >
          {sidebarOpen ? (
            <SearchInput
              placeholder="Buscar"
              iconLeft={<SearchIcon size={20} />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onClear={() => setSearchText('')}
            />
          ) : (
            <SearchIcon size={24} />
          )}

          {!sidebarOpen &&
            searchPortalOpen &&
            searchRef.current &&
            createPortal(
              <PortalWrap
                $top={Math.max(searchRef.current.getBoundingClientRect().top - 21, 8)}
                $left={searchRef.current.getBoundingClientRect().right}
                $maxHeight={window.innerHeight - searchRef.current.getBoundingClientRect().top - 16}
                $arrowTop={28}
                onMouseEnter={() => setSearchPortalOpen(true)}
                onMouseLeave={() => setSearchPortalOpen(false)}
              >
                <PortalCard>
                  <PortalTitle>Buscar</PortalTitle>
                  <div style={{ width: 220 }}>
                    <SearchInput
                      placeholder="Buscar"
                      iconLeft={<SearchIcon size={18} />}
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      onClear={() => setSearchText('')}
                    />
                  </div>
                  <PortalList>
                    {searchText ? (
                      filteredFlat.length > 0 ? (
                        filteredFlat.map((sub) => (
                          <SubitemLink
                            key={sub.path}
                            $active={location.pathname === sub.path}
                            onClick={() => {
                              go(sub.path);
                              setSearchText('');
                            }}
                          >
                            {sub.text}
                          </SubitemLink>
                        ))
                      ) : (
                        <span style={{ padding: 8, fontSize: 13, color: '#545454', textAlign: 'center' }}>
                          Nenhum resultado encontrado
                        </span>
                      )
                    ) : null}
                  </PortalList>
                </PortalCard>
              </PortalWrap>,
              document.body
            )}
        </SearchSlot>

        {sidebarOpen && searchText ? (
          <SubitemsAccordion>
            {filteredFlat.length > 0 ? (
              filteredFlat.map((sub) => (
                <SubitemLink
                  key={sub.path}
                  $active={location.pathname === sub.path}
                  onClick={() => {
                    go(sub.path);
                    setSearchText('');
                  }}
                >
                  {sub.text}
                </SubitemLink>
              ))
            ) : (
              <span style={{ padding: 8, fontSize: 13, color: '#545454', textAlign: 'center' }}>
                Nenhum resultado encontrado
              </span>
            )}
          </SubitemsAccordion>
        ) : (
          bodyItems.map((item) => {
            const hasSubs = !!item.subitems?.length;
            const isSelected = currentSection === item.path;
            const isExpanded = sidebarOpen && categoryOpen === item.text;
            return (
              <ItemWrapper
                key={item.text}
                onMouseLeave={() => {
                  if (!sidebarOpen) setHoveredItem(null);
                }}
              >
                <NavItemButton
                  type="button"
                  $open={sidebarOpen}
                  $selected={isSelected}
                  $catOpen={isExpanded}
                  onMouseEnter={(e) => {
                    if (!sidebarOpen && hasSubs) {
                      setHoveredItem({
                        title: item.text,
                        subitems: item.subitems!,
                        rect: e.currentTarget.getBoundingClientRect(),
                      });
                    }
                  }}
                  onClick={() => {
                    if (item.onClick) {
                      item.onClick();
                    } else if (sidebarOpen && hasSubs) {
                      setCategoryOpen(categoryOpen === item.text ? null : item.text);
                    } else if (hasSubs) {
                      go(item.subitems![0].path);
                    }
                  }}
                >
                  {item.icon}
                  <span>{item.text}</span>
                  {sidebarOpen && hasSubs && <ChevronDownIcon size={18} className="chevron" />}
                </NavItemButton>

                {isExpanded && hasSubs && (
                  <SubitemsAccordion>
                    {item.subitems!.map((sub) => (
                      <SubitemLink
                        key={sub.path}
                        $indent
                        $active={location.pathname === sub.path}
                        onClick={() => go(sub.path)}
                      >
                        {sub.text}
                      </SubitemLink>
                    ))}
                  </SubitemsAccordion>
                )}
              </ItemWrapper>
            );
          })
        )}
      </SidebarBody>

      <SidebarFooter>
        {footerItems.map((item) => (
          <NavItemButton
            key={item.text}
            type="button"
            $open={sidebarOpen}
            $selected={currentSection === item.path}
            $catOpen={false}
            onClick={item.onClick}
          >
            {item.icon}
            <span>{item.text}</span>
          </NavItemButton>
        ))}
      </SidebarFooter>

      {!sidebarOpen &&
        hoveredItem &&
        createPortal(
          <PortalWrap
            $top={Math.max(hoveredItem.rect.top - 21, 8)}
            $left={hoveredItem.rect.right}
            $maxHeight={window.innerHeight - hoveredItem.rect.top - 16}
            $arrowTop={hoveredItem.rect.height / 2 - 8 + (hoveredItem.rect.top - Math.max(hoveredItem.rect.top - 21, 8))}
            onMouseEnter={() => setHoveredItem(hoveredItem)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <PortalCard>
              <PortalTitle>{hoveredItem.title}</PortalTitle>
              <PortalList>
                {hoveredItem.subitems.map((sub) => (
                  <SubitemLink
                    key={sub.path}
                    $active={location.pathname === sub.path}
                    onClick={() => go(sub.path)}
                  >
                    {sub.text}
                  </SubitemLink>
                ))}
              </PortalList>
            </PortalCard>
          </PortalWrap>,
          document.body
        )}
    </SidebarContainer>
  );
};
