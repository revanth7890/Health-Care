import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🧠 MindCare
        </Link>
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/resources">Resources</Link></li>
          {user && !isAdmin && (
            <>
              <li><Link to="/therapy">Therapy</Link></li>
              <li><Link to="/support-groups">Support Groups</Link></li>
              <li><Link to="/forum">Forum</Link></li>
            </>
          )}
          {isAdmin && (
            <>
              <li><Link to="/admin/resources">Manage Resources</Link></li>
              <li><Link to="/admin/sessions">Manage Sessions</Link></li>
            </>
          )}
          {user ? (
            <li>
              <button onClick={logout} className="btn-logout">Logout</button>
            </li>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
