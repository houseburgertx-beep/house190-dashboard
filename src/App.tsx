import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { LoginPage } from './pages/auth/LoginPage';
import { DeliveryConfigPage } from './pages/delivery/DeliveryConfigPage';
import { DeliveryOrdersPage } from './pages/delivery/DeliveryOrdersPage';
import {
  DeliveryAddressesPage,
  DeliveryCouponsPage,
  DeliveryMotoboysPage,
  DeliveryOpeningHoursPage,
  DeliveryRoutesPage,
  DeliverySchedulingPage,
} from './pages/delivery/DeliverySettingsSubpages';
import { MenuPage, ModuleDirectoryPage, OperationPage } from './pages/operation/OtherPages';
import { useDashboardStore } from './store/useDashboardStore';

export const App: React.FC = () => {
  const { loggedIn } = useDashboardStore();

  if (!loggedIn) {
    return <LoginPage />;
  }

  return (
    <AppShell>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/delivery/orders?name=centraldeproducaohouse190" replace />}
        />
        <Route path="/delivery/orders" element={<DeliveryOrdersPage />} />
        <Route path="/delivery/config" element={<DeliveryConfigPage />} />
        <Route path="/delivery/motoboys" element={<DeliveryMotoboysPage />} />
        <Route path="/delivery/addresses" element={<DeliveryAddressesPage />} />
        <Route path="/delivery/opening-hours" element={<DeliveryOpeningHoursPage />} />
        <Route path="/delivery/scheduling" element={<DeliverySchedulingPage />} />
        <Route path="/delivery/scheduled-calendar" element={<DeliveryOpeningHoursPage />} />
        <Route path="/delivery/coupons" element={<DeliveryCouponsPage />} />
        <Route path="/delivery/routes-in-progress" element={<DeliveryRoutesPage />} />

        <Route path="/operation" element={<OperationPage />} />
        <Route path="/op/tables" element={<OperationPage />} />
        <Route path="/op/tables/:id" element={<OperationPage />} />
        <Route
          path="/operation/opening-box"
          element={<ModuleDirectoryPage title="Caixa" subtitle="Abertura, sangrias, reforços e fechamento de caixa" />}
        />
        <Route
          path="/operation/bills"
          element={<ModuleDirectoryPage title="Comandas" subtitle="Histórico e gerenciamento de comandas e pagamentos" />}
        />
        <Route
          path="/kitchen"
          element={<ModuleDirectoryPage title="KDS — Cozinha" subtitle="Painel de preparo em tempo real por praça" />}
        />
        <Route
          path="/reservations"
          element={<ModuleDirectoryPage title="Reservas" subtitle="Gestão de reservas de mesas e horários" />}
        />

        <Route path="/register/menu" element={<MenuPage />} />
        <Route
          path="/register/tables"
          element={<ModuleDirectoryPage title="Mesas e Comandas" subtitle="Organização do salão, número de assentos e QR Codes" />}
        />
        <Route
          path="/register/stock"
          element={<ModuleDirectoryPage title="Estoque e Insumos" subtitle="Insumos, fichas técnicas, perdas, sobras e compras" />}
        />
        <Route
          path="/register/integracoes"
          element={<ModuleDirectoryPage title="Códigos PDV (Integrações)" subtitle="Mapeamento de códigos externos iFood / 99Food" />}
        />
        <Route
          path="/register/fiscal"
          element={<ModuleDirectoryPage title="Vínculos Fiscais" subtitle="NCM, CFOP, CSOSN e grupos fiscais" />}
        />
        <Route
          path="/register/waiters"
          element={<ModuleDirectoryPage title="Garçons" subtitle="Cadastro e comissões da equipe de atendimento" />}
        />
        <Route
          path="/register/users"
          element={<ModuleDirectoryPage title="Usuários" subtitle="Perfis de acesso e permissões por módulo" />}
        />
        <Route
          path="/register/printers"
          element={<ModuleDirectoryPage title="Impressoras e outros" subtitle="Configuração de filas de impressão térmica por setor" />}
        />
        <Route
          path="/fiscal/issued"
          element={<ModuleDirectoryPage title="Notas Emitidas (NFC-e / NF-e)" subtitle="Consulta, download XML e reimpressão de DANFE" />}
        />
        <Route
          path="/profile/info"
          element={<ModuleDirectoryPage title="Editar meu negócio" subtitle="Dados da loja, endereço, logo e horários" />}
        />
        <Route
          path="/profile/user-profile"
          element={<ModuleDirectoryPage title="Alterar perfil da conta" subtitle="Preferências e credenciais do operador" />}
        />
        <Route
          path="/profile/tasks"
          element={<ModuleDirectoryPage title="Tarefas" subtitle="Checklist de implantação e configurações recomendadas" />}
        />
        <Route
          path="/search"
          element={<ModuleDirectoryPage title="Ver mais" subtitle="Todos os módulos disponíveis no painel" />}
        />
        <Route
          path="/help"
          element={<ModuleDirectoryPage title="Central de Ajuda" subtitle="Tutoriais, base de conhecimento e atendimento" />}
        />
        <Route
          path="*"
          element={<Navigate to="/delivery/orders?name=centraldeproducaohouse190" replace />}
        />
      </Routes>
    </AppShell>
  );
};
export default App;
