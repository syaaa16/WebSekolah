import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UserLayout from './component/UserLayout';
import AdminLayout from './component/AdminLayout';
import LandingPage from './pages/landingPages';
import Berita from './pages/newsPages';
import DetailBerita from './pages/detailNewsPages';
import Ppdb from './pages/PPDB';
import ProfilSekolah from './pages/schoolProfilePages';
import HubunganIndustri from './pages/IndustrialVisit';
import Prestasi from './pages/achievements';
import Fasilitas from './pages/Facilities';
import Akomodasi from './pages/accommodations';
import ProfilGuru from './pages/TeacherProfile';
import Ekstrakurikuler from './pages/extracurricular';
import SholatDhuha from './pages/prayDhuha';
import Login from './pages/login';
import BeritaPagesAdmin from './pages/admin/beritaPages';
import CreateBeritaAdmin from './pages/admin/createBerita';
import ScrollToTop from './component/scrollTop';
import ScrollReveal from './component/ScrollReveal';
import DetailNewsPagesAdmin from './pages/admin/detailNewsPages';
import ProfilJurusan from './pages/departemenPages';

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="container">
        <div className="notfound-card">
          <h1>Halaman tidak ditemukan</h1>
          <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
          <Link to="/" className="btn-back-home">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollReveal />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<AdminLayout />} path="/admin">
          <Route path="berita" element={<BeritaPagesAdmin />} />
          <Route path="berita/tambah" element={<CreateBeritaAdmin />} />
          <Route path="berita/edit/:id" element={<CreateBeritaAdmin />} />
          <Route path="berita/:slug" element={<DetailNewsPagesAdmin />} />
        </Route>

        <Route element={<UserLayout />} path="/">
          <Route index element={<LandingPage />} />
          <Route path="berita" element={<Berita />} />
          <Route path="berita/:slug" element={<DetailBerita />} />
          <Route path="ppdb" element={<Ppdb />} />
          <Route path="tentang-kami" element={<ProfilSekolah />} />
          <Route path="tentang-kami/profil-sekolah" element={<ProfilSekolah />} />
          <Route path="tentang-kami/hubungan-industri" element={<HubunganIndustri />} />
          <Route path="tentang-kami/prestasi" element={<Prestasi />} />
          <Route path="tentang-kami/fasilitas" element={<Fasilitas />} />
          <Route path="tentang-kami/profil-guru" element={<ProfilGuru />} />
          <Route path="tentang-kami/akomodasi" element={<Akomodasi />} />
          <Route path="program" element={<LandingPage />} />
          <Route path="program/profil-jurusan" element={<ProfilJurusan />} />
          <Route path="program/ekstrakurikuler" element={<Ekstrakurikuler />} />
          <Route path="program/sholat-dhuha" element={<SholatDhuha />} />
          <Route path="program/kunjungan-industri" element={<HubunganIndustri />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
