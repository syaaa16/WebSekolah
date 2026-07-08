import { Outlet } from 'react-router-dom';
import NavbarAdmin from './navbarAdmin';
import FooterAdmin from './footerAdmin';
import '../style/admin.css';

const AdminLayout = () => {
  return (
    <>
      <NavbarAdmin />
      <main className="app-main admin-main">
        <Outlet />
      </main>
      <FooterAdmin />
    </>
  );
};

export default AdminLayout;
