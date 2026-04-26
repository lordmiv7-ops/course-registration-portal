import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">Nexus Learning</Link>
        <ul className="nav-links">
          <li><Link to="/courses" className="nav-link">Catalog</Link></li>
          {user ? (
            <>
              <li><Link to="/enrolled" className="nav-link">Enrolled Courses</Link></li>
              <li><button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 1rem' }}>Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="nav-link">Login</Link></li>
              <li><Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Get Started</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
