import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../style/navbar.css';

import logo from '../assets/logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <Link to="/" className="logo-link">
          <img src={logo} alt="Logo PGRI 2 Sidoarjo" />
          <span className="logo-text">SMK PGRI 2 Sidoarjo</span>
        </Link>
      </div>

      <ul className="menu-list">
        <li>
          <NavLink to="/" end>Beranda</NavLink>
        </li>

        <li className="dropdown">
          <NavLink to="/tentang-kami" className="dropdown-toggle">
            Tentang Kami <span className="arrow">▼</span>
          </NavLink>
          <ul className="dropdown-menu">
            <li><Link to="/tentang-kami/profil-sekolah">Profil Sekolah</Link></li>
            <li><Link to="/tentang-kami/hubungan-industri">Hubungan Industri</Link></li>
            <li><Link to="/tentang-kami/prestasi">Prestasi</Link></li>
            <li><Link to="/tentang-kami/fasilitas">Fasilitas</Link></li>
            <li><Link to="/tentang-kami/profil-guru">Profil Guru</Link></li>
            <li><Link to="/tentang-kami/akomodasi">Akomodasi</Link></li>
          </ul>
        </li>

        <li className="dropdown">
          <NavLink to="/program/profil-jurusan" className="dropdown-toggle">
            Program <span className="arrow">▼</span>
          </NavLink>
          <ul className="dropdown-menu">
            <li><Link to="/program/profil-jurusan">Profil Jurusan</Link></li>
            <li><Link to="/program/ekstrakurikuler">Ekstrakurikuler</Link></li>
            <li><Link to="/program/sholat-dhuha">Sholat Dhuha</Link></li>
            <li><Link to="/program/kunjungan-industri">Kunjungan Industri</Link></li>
          </ul>
        </li>

        <li>
          <NavLink to="/berita">Berita</NavLink>
        </li>

        <li>
          <Link to="/ppdb" className="btn-ppdb">
            PPDB
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;