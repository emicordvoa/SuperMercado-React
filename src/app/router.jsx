import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import ProductsPage from '../pages/ProductsPage.jsx';
import CategoriesPage from '../pages/CategoriesPage.jsx';
import PointOfSalePage from '../pages/PointOfSalePage.jsx';
import SalesPage from '../pages/SalesPage.jsx';
import InventoryPage from '../pages/InventoryPage.jsx';
import SettingsPage from '../pages/SettingsPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="productos" element={<ProductsPage />} />
        <Route path="categorias" element={<CategoriesPage />} />
        <Route path="caja" element={<PointOfSalePage />} />
        <Route path="ventas" element={<SalesPage />} />
        <Route path="inventario" element={<InventoryPage />} />
        <Route path="configuracion" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
