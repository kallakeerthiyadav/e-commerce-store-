import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loading } from '../../components/ui/Loading';

export function AdminRoute() {
  const { user, loading } = useAuth();

  if (loading) return <Loading text="Loading..." />;

  if (!user || !user.is_admin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
