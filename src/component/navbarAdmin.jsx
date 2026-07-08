import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../style/navbarAdmin.css';

const NavbarAdmin = () => {
  const navigate = useNavigate();

  // ===== HANDLE LOGOUT =====
  const handleLogout = () => {
    // Hapus token dari localStorage (atau sessionStorage)
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Redirect ke halaman login
    navigate('/login');
  };

  return (
    <nav className="navbar-admin">
      <div className="navbar-admin-container">
        
        {/* ===== LOGO / BRAND ===== */}
        <div className="navbar-brand">
          <Link to="/admin/berita" className="brand-link">
            <span className="brand-text">Admin SMK PGRI 2</span>
          </Link>
        </div>

        {/* ===== MENU KANAN ===== */}
        <ul className="navbar-menu">
          {/* Menu Berita */}
          <li>
            <Link to="/admin/berita" className="nav-link active">
              Berita
            </Link>
          </li>

          {/* Menu Logout */}
          <li>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default NavbarAdmin;