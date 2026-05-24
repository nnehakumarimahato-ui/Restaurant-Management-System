import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import ReservationPage from './pages/ReservationPage';
import OrderPage from './pages/OrderPage';
import KitchenPage from './pages/KitchenPage';
import BillingPage from './pages/BillingPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import { getStoredUser, logout } from './services/auth';

function App() {
  const [user, setUser] = useState(getStoredUser);

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage user={user} onLogin={setUser} />} />
      <Route
        path="/"
        element={
          <ProtectedRoute user={user}>
            <Layout user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="reservations" element={<ReservationPage />} />
        <Route
          path="orders"
          element={
            <ProtectedRoute user={user} allowedRoles={[ 'Waiter', 'Admin' ]}>
              <OrderPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="kitchen"
          element={
            <ProtectedRoute user={user} allowedRoles={[ 'Chef', 'Admin' ]}>
              <KitchenPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing"
          element={
            <ProtectedRoute user={user} allowedRoles={[ 'Waiter', 'Admin' ]}>
              <BillingPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
