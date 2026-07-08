import React from 'react';
import '../style/footerAdmin.css';

const FooterAdmin = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-admin">
      <div className="footer-admin-container">
        <div className="footer-admin-left">
          <span className="footer-admin-brand">Admin SMK PGRI 2 Sidoarjo</span>
        </div>
        <div className="footer-admin-center">
          <span>© {currentYear} - All Rights Reserved</span>
        </div>
        <div className="footer-admin-right">
          <span>Version 1.0.0</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterAdmin;