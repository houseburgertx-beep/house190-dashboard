import React, { useState } from 'react';
import styled from 'styled-components';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Button } from '../../components/ui/Primitives';

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #faf7f8;
`;

const LoginCard = styled.form`
  width: 100%;
  max-width: 488px;
  background: #ffffff;
  border-radius: 12px;
  padding: 32px 24px;
  box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 0px 1px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  label {
    font-weight: 700;
    font-size: 14px;
    color: #222222;
  }
  input {
    width: 100%;
    max-width: 440px;
    height: 44px;
    padding: 10px 14px;
    border: 1px solid #c6c6c6;
    border-radius: 8px;
    font-size: 14px;
    &:focus {
      outline: none;
      border-color: #c8131b;
    }
  }
`;

export const LoginPage: React.FC = () => {
  const { login } = useDashboardStore();
  const [email, setEmail] = useState('centraldeproducaohouse190@restaurante.app');
  const [password, setPassword] = useState('••••••••');

  return (
    <Container>
      <LoginCard
        onSubmit={(e) => {
          e.preventDefault();
          login();
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#222' }}>
            Acessar Painel
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#545454' }}>
            Central de Produção House 190
          </p>
        </div>

        <InputGroup>
          <label htmlFor="login-email">E-mail ou usuário</label>
          <input
            id="login-email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </InputGroup>

        <InputGroup>
          <label htmlFor="login-pass">Senha</label>
          <input
            id="login-pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputGroup>

        <Button type="submit" size="large" style={{ width: '100%' }}>
          Entrar no Sistema
        </Button>
      </LoginCard>
    </Container>
  );
};
