import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { token, role } = useAuth();

  // Redirect unauthenticated users to login page
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Redirect non-matching roles (e.g. customer visiting /agent) to /my-parcels
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/my-parcels" replace />;
  }

  return children;
}
