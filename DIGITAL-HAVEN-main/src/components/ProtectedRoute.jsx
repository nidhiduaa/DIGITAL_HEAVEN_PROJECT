import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ProtectedRoute() {
  const { session } = useApp();
  const location = useLocation();
  return session ? <Outlet /> : <Navigate to="/workspace/register" replace state={{ from: location }} />;
}
