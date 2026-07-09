import { createBrowserRouter, Navigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import ShopsPage from '../pages/ShopsPage';
import CategoriesPage from '../pages/CategoriesPage';
import ProductsPage from '../pages/ProductsPage';
import PartiesPage from '../pages/PartiesPage';
import PurchasesPage from '../pages/PurchasesPage';
import SalesPage from '../pages/SalesPage';
import PaymentsPage from '../pages/PaymentsPage';
import ExpensesPage from '../pages/ExpensesPage';
import StockAdjustmentsPage from '../pages/StockAdjustmentsPage';
import ReportsPage from '../pages/ReportsPage';
import LandingPage from '../pages/LandingPage';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/shops', element: <ShopsPage /> },
      { path: '/categories', element: <CategoriesPage /> },
      { path: '/products', element: <ProductsPage /> },
      { path: '/parties', element: <PartiesPage /> },
      { path: '/purchases', element: <PurchasesPage /> },
      { path: '/sales', element: <SalesPage /> },
      { path: '/payments', element: <PaymentsPage /> },
      { path: '/expenses', element: <ExpensesPage /> },
      { path: '/stock-adjustments', element: <StockAdjustmentsPage /> },
      { path: '/reports', element: <ReportsPage /> },
    ],
  },
]);

