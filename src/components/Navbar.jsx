import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, LogOut, Menu, Moon, Sun, X } from 'lucide-react';

// Top navigation bar. Receives the logged-in user and a few functions from App as props.
function Navbar({ currentUser, onLogout, theme, onToggleTheme, favoriteCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    setMenuOpen(false);
    navigate('/');
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-mark">D</span>
          <span className="logo-text">Drive<span>Ease</span></span>
        </Link>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end className="nav-link" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/cars" className="nav-link" onClick={closeMenu}>Rent a car</NavLink>
          {currentUser && <NavLink to="/my-bookings" className="nav-link" onClick={closeMenu}>My bookings</NavLink>}
          {currentUser && currentUser.role === 'admin' && (
            <NavLink to="/admin" className="nav-link" onClick={closeMenu}>Admin</NavLink>
          )}

          {/* Login buttons inside the mobile menu */}
          {!currentUser && (
            <div className="nav-auth-mobile">
              <Link to="/login" className="btn btn-ghost" onClick={closeMenu}>Log in</Link>
              <Link to="/register" className="btn btn-primary" onClick={closeMenu}>Sign up</Link>
            </div>
          )}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Change theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/favorites" className="icon-btn has-count" aria-label="Favourites">
            <Heart size={18} />
            {favoriteCount > 0 && <span className="count">{favoriteCount}</span>}
          </Link>

          {currentUser ? (
            <div className="nav-user">
              <span className="user-name">Hi, {currentUser.name.split(' ')[0]}</span>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                <LogOut size={15} /> Log out
              </button>
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
            </div>
          )}

          <button className="icon-btn nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
