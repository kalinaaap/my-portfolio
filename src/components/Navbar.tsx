import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const links = [
    { path: '/',         label: '[HOME]'     },
    { path: '/about',    label: '[ABOUT]'    },
    { path: '/projects', label: '[PROJECTS]' },
    { path: '/contact',  label: '[CONTACT]'  },
  ];

  return (
    <nav style={{
      borderBottom: '2px solid var(--border)',
      padding: '15px 20px',
      display: 'flex',
      gap: '30px',
      flexWrap: 'wrap',
      backgroundColor: 'var(--bg)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      alignItems: 'center',
    }}>
      {links.map(link => (
        <Link
          key={link.path}
          to={link.path}
          style={{
            color: location.pathname === link.path ? 'var(--text-yellow)' : 'var(--text)',
            textDecoration: 'none',
            fontSize: '11px',
          }}
        >
          {link.label}
        </Link>
      ))}

      <button
        onClick={toggleTheme}
        style={{
          marginLeft: 'auto',
          background: 'transparent',
          border: '2px solid var(--border)',
          color: 'var(--text)',
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '9px',
          padding: '6px 12px',
          cursor: 'pointer',
        }}
      >
        {isDark ? '[ ☀ LIGHT ]' : '[ ☾ DARK ]'}
      </button>
    </nav>
  );
};

export default Navbar;