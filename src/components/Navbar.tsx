import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { path: '/',         label: '[HOME]'     },
    { path: '/about',    label: '[ABOUT]'    },
    { path: '/projects', label: '[PROJECTS]' },
    { path: '/contact',  label: '[CONTACT]'  },
  ];

  return (
    <nav style={{
      borderBottom: '2px solid var(--border)',
      padding: '12px 20px',
      backgroundColor: 'var(--nav-bg)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Top row — logo + hamburger */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{
          color: 'var(--text)',
          fontSize: '10px',
          fontFamily: "'Press Start 2P', monospace",
        }}>
          KP.exe
        </span>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {/* Theme toggle — always visible */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'transparent',
              border: '2px solid var(--border)',
              color: 'var(--text)',
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '8px',
              padding: '5px 10px',
              cursor: 'pointer',
            }}
          >
            {isDark ? '[ ☀ ]' : '[ ☾ ]'}
          </button>

          {/* Hamburger button — visible on mobile only */}
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            style={{
              background: 'transparent',
              border: '2px solid var(--border)',
              color: 'var(--text)',
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '8px',
              padding: '5px 10px',
              cursor: 'pointer',
              display: 'block',
            }}
            className="hamburger-btn"
          >
            {menuOpen ? '[ X ]' : '[ ≡ ]'}
          </button>
        </div>
      </div>

      <div
  className={`nav-links${menuOpen ? ' open' : ''}`}
  style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    marginTop: '10px',
  }}
>
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setMenuOpen(false)}
            style={{
              color: location.pathname === link.path ? 'var(--text-yellow)' : 'var(--text)',
              textDecoration: 'none',
              fontSize: '10px',
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;