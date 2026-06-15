import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const PLACEHOLDER_AVATAR =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="%23e5eeff"/%3E%3Ctext x="50%25" y="54%25" font-family="Inter" font-size="16" fill="%234f6073" text-anchor="middle" dy=".3em"%3E%3F%3C/text%3E%3C/svg%3E';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`flex justify-between items-center w-full px-margin-desktop py-md sticky top-0 z-50 shadow-sm bg-surface transition-all ${
        scrolled ? 'glass-header shadow-md' : ''
      }`}
    >
      {/* Logo + Nav */}
      <div className="flex items-center gap-xl">
        <Link to="/" className="font-display font-bold text-h3 text-primary hover:opacity-80 transition-opacity">
          PropSpace
        </Link>
        <nav className="hidden md:flex items-center gap-lg">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `font-label-md text-label-md transition-colors ${
                isActive
                  ? 'text-secondary font-bold border-b-2 border-secondary pb-1'
                  : 'text-on-surface-variant hover:text-primary'
              }`
            }
          >
            Browse
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to="/my-listings"
              className={({ isActive }) =>
                `font-label-md text-label-md transition-colors ${
                  isActive
                    ? 'text-secondary font-bold border-b-2 border-secondary pb-1'
                    : 'text-on-surface-variant hover:text-primary'
                }`
              }
            >
              My Listings
            </NavLink>
          )}
          {isAuthenticated && (
            <NavLink
              to="/listings/new"
              className={({ isActive }) =>
                `font-label-md text-label-md transition-colors ${
                  isActive
                    ? 'text-secondary font-bold border-b-2 border-secondary pb-1'
                    : 'text-on-surface-variant hover:text-primary'
                }`
              }
            >
              New Listing
            </NavLink>
          )}
        </nav>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-md">
        {isAuthenticated ? (
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-sm cursor-pointer hover:bg-surface-container-low p-xs rounded-lg transition-all"
            >
              <img
                src={user?.avatarUrl || PLACEHOLDER_AVATAR}
                alt="User profile"
                onError={(e) => { e.currentTarget.src = PLACEHOLDER_AVATAR; }}
                className="w-9 h-9 rounded-full object-cover border-2 border-surface-container shadow-sm"
              />
              <span className="material-symbols-outlined text-primary text-[20px]">expand_more</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-sm w-48 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg z-50 overflow-hidden">
                <div className="px-lg py-md border-b border-outline-variant">
                  <p className="font-label-md text-label-md text-on-surface truncate">{user?.username}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{user?.email}</p>
                </div>
                <Link
                  to="/account"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-sm px-lg py-sm text-on-surface hover:bg-surface-container transition-colors font-body-sm text-body-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">settings</span>
                  Account Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-sm px-lg py-sm text-error hover:bg-error-container transition-colors font-body-sm text-body-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span>
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-sm">
            <Link
              to="/login"
              className="px-md py-sm rounded-lg font-button-text text-button-text text-primary hover:bg-surface-container-low transition-all"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="bg-secondary text-on-secondary px-lg py-sm rounded-lg font-button-text text-button-text hover:opacity-90 transition-all shadow-sm"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
