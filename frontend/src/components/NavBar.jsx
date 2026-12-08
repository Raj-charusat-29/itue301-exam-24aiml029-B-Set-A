import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to={token ? (role === 'agent' ? '/agent' : '/my-parcels') : '/'} className="brand">
        SwiftParcel
      </Link>

      <div className="nav-links">
        {!token && <Link to="/">Login</Link>}

        {token && role !== 'agent' && (
          <>
            <Link to="/book">Book Parcel</Link>
            <Link to="/my-parcels">My Parcels</Link>
          </>
        )}

        {/* Agent link is rendered only for agents */}
        {token && role === 'agent' && <Link to="/agent">Agent Panel</Link>}

        {token && (
          <div className="nav-user">
            <span>{customer?.name} ({role})</span>
            <button type="button" className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
