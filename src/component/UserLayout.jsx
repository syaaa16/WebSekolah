import { Outlet } from 'react-router-dom';
import Navbar from './navbar';
import Footer from './footer';
import '../style/pages.css';

const UserLayout = () => {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default UserLayout;
