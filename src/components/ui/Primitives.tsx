import React, { useEffect, useRef } from 'react';
import styled, { css } from 'styled-components';
import { CheckIcon, CloseIcon } from '../icons/TakeatIcons';

type ColorKey = 'primary' | 'red' | 'green' | 'yellow' | 'blue' | 'orange';
type ButtonVariant = 'default' | 'outlined' | 'tonal' | 'text';
type ButtonSize = 'small' | 'medium' | 'large';

const COLOR_MAP: Record<ColorKey, { default: string; dark: string; darker: string; lightest: string }> = {
  primary: { default: '#c8131b', dark: '#94090f', darker: '#610206', lightest: '#e5a1a4' },
  red: { default: '#c8131b', dark: '#94090f', darker: '#610206', lightest: '#e5a1a4' },
  green: { default: '#2ec9b7', dark: '#1d9688', darker: '#0f635a', lightest: '#bce3de' },
  yellow: { default: '#ffb32f', dark: '#cc8c1d', darker: '#99670f', lightest: '#ffebc8' },
  blue: { default: '#01afff', dark: '#018ccc', darker: '#016999', lightest: '#99dfff' },
  orange: { default: '#FF7D24', dark: '#CC5F14', darker: '#994409', lightest: '#FFD8BD' },
};

const RADIUS_MAP: Record<ButtonSize, string> = {
  large: '12px',
  medium: '8px',
  small: '4px',
};

const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $colorKey: ColorKey;
  $customColor?: string;
  $hasIcon: boolean;
  $textAndIcon: boolean;
}>`
  width: fit-content;
  height: ${({ theme, $size }) => theme.components.button.height[$size]};
  border: none;
  padding: ${({ theme, $size, $hasIcon, $textAndIcon }) => {
    const p = theme.components.button.padding[$size];
    return $textAndIcon ? p.textAndIcon : $hasIcon ? p.icon : p.text;
  }};
  background-color: ${({ $colorKey, $customColor }) => $customColor || COLOR_MAP[$colorKey].default};
  border-radius: ${({ $size }) => RADIUS_MAP[$size]};
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
  font-family: 'Poppins', sans-serif;
  font-size: ${({ theme, $size }) => theme.components.button.fontSize[$size]};
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.5px;
  text-align: center;
  color: #ffffff;
  white-space: nowrap;

  svg {
    font-size: ${({ theme, $size }) => theme.components.button.iconSize[$size]};
    fill: #ffffff;
    flex-shrink: 0;
    transition: all 0.3s;
  }

  &:hover {
    background-color: ${({ $colorKey, $customColor }) => $customColor || COLOR_MAP[$colorKey].dark};
  }

  &:disabled {
    background-color: #ededed;
    color: #c6c6c6;
    cursor: default;
    svg {
      fill: #c6c6c6;
    }
  }

  ${({ $variant, $colorKey, $customColor }) => {
    const c = $customColor || COLOR_MAP[$colorKey].default;
    const dark = $customColor || COLOR_MAP[$colorKey].dark;
    const lightest = COLOR_MAP[$colorKey].lightest;
    if ($variant === 'outlined') {
      return css`
        background-color: transparent;
        border: 1px solid ${c};
        color: ${c};
        svg {
          fill: ${c};
        }
        &:hover:not(:disabled) {
          background-color: ${$colorKey === 'red' || $colorKey === 'primary' ? '#fef2f2' : '#f6f6f6'};
        }
        &:disabled {
          background-color: #f6f6f6;
          color: #c6c6c6;
          border-color: #c6c6c6;
        }
      `;
    }
    if ($variant === 'tonal') {
      return css`
        background-color: ${lightest};
        color: ${dark};
        svg {
          fill: ${dark};
        }
        &:hover:not(:disabled) {
          filter: brightness(0.96);
        }
      `;
    }
    if ($variant === 'text') {
      return css`
        background-color: transparent;
        color: ${c};
        svg {
          fill: ${c};
        }
        &:hover:not(:disabled) {
          background-color: rgba(0, 0, 0, 0.05);
        }
      `;
    }
    return null;
  }}
`;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ColorKey;
  customColor?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'medium',
  color = 'primary',
  customColor,
  icon,
  children,
  type = 'button',
  ...rest
}) => (
  <StyledButton
    type={type}
    $variant={variant}
    $size={size}
    $colorKey={color}
    $customColor={customColor}
    $hasIcon={!!icon}
    $textAndIcon={!!icon && !!children}
    {...rest}
  >
    {icon}
    {children}
  </StyledButton>
);

const SearchWrap = styled.div<{ $hasLeft: boolean; $hasRight: boolean }>`
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  font-size: 12px;
  color: #7a7a7a;

  .icon-left,
  .icon-right {
    position: absolute;
    bottom: 50%;
    transform: translateY(50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #545454;
    svg {
      width: 20px;
      height: 20px;
      fill: #545454;
    }
  }

  .icon-left {
    left: 12px;
    pointer-events: none;
  }

  .icon-right {
    right: 12px;
    cursor: pointer;
  }

  input {
    height: 40px;
    width: 100%;
    padding: ${({ $hasLeft, $hasRight }) =>
      `8px ${$hasRight ? '40px' : '16px'} 8px ${$hasLeft ? '40px' : '16px'}`};
    border-radius: 8px;
    border: 1px solid #7a7a7a;
    background-color: #ffffff;
    color: #222222;
    font-family: 'Poppins', sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: 0.1px;

    &::placeholder {
      color: #7a7a7a;
    }

    &:hover {
      border-color: #545454;
    }

    &:focus {
      outline: none;
      border-color: #222222;
    }
  }
`;

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  onClear?: () => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  iconLeft,
  iconRight,
  onClear,
  value,
  ...rest
}) => {
  const showClear = typeof value === 'string' && value.length > 0 && !!onClear;
  return (
    <SearchWrap $hasLeft={!!iconLeft} $hasRight={!!iconRight || showClear}>
      {iconLeft && <span className="icon-left">{iconLeft}</span>}
      <input value={value} {...rest} />
      {showClear ? (
        <span className="icon-right" onClick={onClear}>
          <CloseIcon size={18} />
        </span>
      ) : (
        iconRight && <span className="icon-right">{iconRight}</span>
      )}
    </SearchWrap>
  );
};

// Exact tl.v (Tabs component from vendor.chunk.js)
const TabsContainer = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: flex-end;
  background-color: transparent;
  width: fit-content;
  border-radius: 8px 8px 0 0;
  gap: 3px;
  position: relative;
  flex-wrap: wrap;
`;

const TabButton = styled.div<{ $selected: boolean; $horizontalPadding?: number }>`
  padding: 5px ${({ $horizontalPadding }) => $horizontalPadding || 20}px;
  border-radius: 8px 8px 0 0;
  background-color: ${({ $selected }) => ($selected ? '#ffffff' : '#f2f2f2')};
  ${({ $selected }) => $selected && 'box-shadow: 1px 0px 5px 1px rgba(0,0,0,0.1);'}
  clip-path: inset(-15px -15px 0px -15px);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid transparent;
  transition: all 0.2s;
  z-index: ${({ $selected }) => ($selected ? 3 : 1)};

  font-family: 'Poppins', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  text-align: center;
  color: #2e2c2d;
  white-space: nowrap;

  @media (max-width: 1150px) {
    font-size: 12px;
    padding: 5px 15px;
  }
`;

const TabCounter = styled.div`
  min-width: 25px;
  width: fit-content;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background-color: #a2a2a2;
  font-family: 'Poppins', sans-serif;
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  color: #ffffff;
`;

export const TakeatTabs: React.FC<{
  tabs: string[];
  selected: number;
  onChangeTab: (idx: number) => void;
  counter?: (number | null)[];
  horizontalPadding?: number;
}> = ({ tabs, selected, onChangeTab, counter, horizontalPadding }) => (
  <TabsContainer>
    {tabs.map((label, idx) => (
      <TabButton
        key={label}
        $selected={selected === idx}
        $horizontalPadding={horizontalPadding}
        onClick={() => onChangeTab(idx)}
      >
        <span>{label}</span>
        {counter && counter[idx] !== null && counter[idx] !== undefined && counter[idx]! > 0 && (
          <TabCounter>{counter[idx]}</TabCounter>
        )}
      </TabButton>
    ))}
  </TabsContainer>
);

// Checkbox matching Takeat p.e
const CheckboxLabel = styled.label<{ $disabled?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  user-select: none;
  margin: 0;
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
`;

const CheckboxBox = styled.span<{ $checked: boolean; $accent?: string }>`
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 2px solid ${({ $checked, $accent }) => ($checked ? $accent || '#c8131b' : $accent ? $accent : '#7a7a7a')};
  background-color: ${({ $checked, $accent }) => ($checked ? $accent || '#c8131b' : '#ffffff')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  transition: all 0.15s;
  flex-shrink: 0;
`;

const CheckboxText = styled.span`
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #222222;
`;

export const Checkbox: React.FC<{
  checked: boolean;
  onChange?: () => void;
  label?: string;
  disabled?: boolean;
  accentColor?: string;
}> = ({ checked, onChange, label, disabled, accentColor }) => (
  <CheckboxLabel
    $disabled={disabled}
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled && onChange) onChange();
    }}
  >
    <CheckboxBox $checked={checked} $accent={accentColor}>{checked && <CheckIcon size={14} />}</CheckboxBox>
    {label && <CheckboxText>{label}</CheckboxText>}
  </CheckboxLabel>
);

// Exact Tabs__TabButton (jte) underline tab bar
const UnderlineTabsBar = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
`;

const UnderlineTabBtn = styled.button<{ $active: boolean }>`
  background: transparent;
  border: none;
  padding: 0 0 8px 0;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: ${({ $active }) => ($active ? '#222222' : '#545454')};
  border-bottom: 2px solid ${({ $active }) => ($active ? '#c8131b' : 'transparent')};
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: #222222;
  }

  &:focus {
    outline: none;
  }
`;

export const UnderlineTabs: React.FC<{
  tabs: string[];
  selected: number;
  onChangeTab: (idx: number) => void;
}> = ({ tabs, selected, onChangeTab }) => (
  <UnderlineTabsBar role="tablist">
    {tabs.map((label, idx) => (
      <UnderlineTabBtn
        key={label}
        type="button"
        role="tab"
        aria-selected={selected === idx}
        $active={selected === idx}
        onClick={() => onChangeTab(idx)}
      >
        {label}
      </UnderlineTabBtn>
    ))}
  </UnderlineTabsBar>
);

// Switch matching Takeat p.ic
const SwitchTrack = styled.button<{ $checked: boolean; $color?: string; $disabled?: boolean }>`
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 999px;
  border: none;
  padding: 2px;
  background-color: ${({ $checked, $color }) => ($checked ? $color || '#2EC9B7' : '#c6c6c6')};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  transition: background-color 0.2s ease;
  flex-shrink: 0;
`;

const SwitchThumb = styled.span<{ $checked: boolean }>`
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transform: translateX(${({ $checked }) => ($checked ? '20px' : '0px')});
  transition: transform 0.2s ease;
`;

export const Switch: React.FC<{
  checked: boolean;
  onChange: () => void;
  color?: string;
  disabled?: boolean;
}> = ({ checked, onChange, color, disabled }) => (
  <SwitchTrack
    type="button"
    role="switch"
    aria-checked={checked}
    $checked={checked}
    $color={color}
    $disabled={disabled}
    onClick={() => !disabled && onChange()}
  >
    <SwitchThumb $checked={checked} />
  </SwitchTrack>
);

// Modal matching Takeat's sc-1414e5x / p.cc
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(34, 34, 34, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;

  @media (max-width: 768px) {
    align-items: flex-end;
  }
`;

const ModalCard = styled.div<{ $width?: string }>`
  display: flex;
  flex-direction: column;
  width: ${({ $width }) => $width || '560px'};
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 0px 1px 0px rgba(0, 0, 0, 0.12);

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
    max-height: 92vh;
    border-radius: 24px 24px 0 0;
  }
`;

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  width?: string;
  children: React.ReactNode;
}> = ({ open, onClose, width, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <Overlay onClick={onClose}>
      <ModalCard $width={width} onClick={(e) => e.stopPropagation()}>
        {children}
      </ModalCard>
    </Overlay>
  );
};

// Dropdown Menu matching p.j
export const DropdownMenuBox = styled.div<{ $width?: string }>`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 999;
  min-width: ${({ $width }) => $width || '200px'};
  background: #ffffff;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 4px 8px 0px #00000024;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const useOutsideClick = (
  ref: React.RefObject<HTMLElement | null>,
  active: boolean,
  onClose: () => void
) => {
  useEffect(() => {
    if (!active) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [active, onClose, ref]);
};
