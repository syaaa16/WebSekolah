import React from 'react';
import { Link } from 'react-router-dom';
import '../style/footer.css';

// Ganti path ini sesuai lokasi logo kamu
import logo from '../assets/logo.png'; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* ===== KOLOM KIRI: LOGO & DESKRIPSI ===== */}
        <div className="footer-col footer-col-left">
          <img src={logo} alt="Logo PGRI 2 Sidoarjo" className="footer-logo" />
          <p className="footer-desc">
            SMK PGRI 2 Sidoarjo
            <br />
            <span>Mencerdaskan Generasi Unggul & Berkarakter</span>
          </p>
        </div>

        {/* ===== KOLOM TENGAH: PAGES ===== */}
        <div className="footer-col footer-col-middle">
          <h4 className="footer-title">Pages</h4>
          <ul className="footer-menu">
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/tentang-kami">Tentang Kami</Link></li>
            <li><Link to="/program">Program</Link></li>
            <li><Link to="/berita">Berita</Link></li>
            <li><Link to="/ppdb">PPDB</Link></li>
          </ul>
        </div>

        {/* ===== KOLOM KANAN: LOKASI (MAPS) ===== */}
        <div className="footer-col footer-col-right">
          <h4 className="footer-title">Lokasi Sekolah</h4>
          <div className="map-wrapper">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.2071333060735!2d112.71952107400367!3d-7.442320192568684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7e784744dd957%3A0x941c527acad798f8!2sSMK%20PGRI-2%20SIDOARJO!5e0!3m2!1sid!2sus!4v1783480291704!5m2!1sid!2sus"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi PGRI 2 Sidoarjo"
              className="map-iframe"
            ></iframe>
          </div>
          {/* Catatan: Ganti link embed di atas dengan link maps sekolah kamu yang asli */}
        </div>

      </div>
    </footer>
  );
};

export default Footer;