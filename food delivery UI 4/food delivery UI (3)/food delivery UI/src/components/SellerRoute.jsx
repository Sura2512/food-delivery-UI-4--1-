import { useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SellerRoute({ children }) {
  const { isAuthenticated, isSeller } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/seller/login" replace state={{ from: location }} />;
  }

  if (!isSeller) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
