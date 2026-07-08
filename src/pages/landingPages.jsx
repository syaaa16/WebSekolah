import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../component/button';
import { 
  GraduationCap, 
  Trophy, 
  Users, 
  Building2,
  ArrowRight
} from 'lucide-react';
import cowobajubiruImg from '../assets/cowobajubiru.png';
import cewebajuputihImg from '../assets/cewebajuputih.png';
import cewebajupinkImg from '../assets/cewebajupink.png';
import cewebajuorenImg from '../assets/cewebajuoren.png';
import ceweBertigaImg from '../assets/cewe bertiga.png';

// ===== DATA PROGRAM KEAHLIAN =====
const programData = {
  RPL: {
    title: 'Rekayasa Perangkat Lunak',
    image: cowobajubiruImg,
    description: 'Mempelajari pengembangan perangkat lunak, pemrograman web, mobile, dan desain sistem informasi. Lulusan siap menjadi programmer, web developer, atau software engineer.',
    details: ['Pemrograman Web (HTML, CSS, JS, PHP)', 'Mobile Development', 'Database Management', 'UI/UX Design']
  },
  TJAT: {
    title: 'Teknik Jaringan Akses Telekomunikasi',
    image: cewebajuputihImg,
    description: 'Mempelajari instalasi, konfigurasi, dan pemeliharaan jaringan telekomunikasi, fiber optik, dan perangkat jaringan modern.',
    details: ['Instalasi Jaringan', 'Fiber Optik', 'Konfigurasi Server', 'Keamanan Jaringan']
  },
  Akuntansi: {
    title: 'Akuntansi dan Keuangan Lembaga',
    image: cewebajupinkImg,
    description: 'Mempelajari pencatatan keuangan, pembukuan, perpajakan, dan pengelolaan keuangan perusahaan.',
    details: ['Akuntansi Dasar', 'Manajemen Keuangan', 'Perpajakan', 'Software Akuntansi']
  },
  DKV: {
    title: 'Desain Komunikasi Visual',
    image: cewebajuorenImg,
    description: 'Mempelajari desain grafis, multimedia, animasi, dan branding untuk kebutuhan industri kreatif.',
    details: ['Desain Grafis', 'Animasi 2D/3D', 'Videografi', 'Branding']
  },
  'Manajemen Perkantoran': {
    title: 'Manajemen Perkantoran dan Layanan Bisnis',
    image: cowobajubiruImg,
    description: 'Mempelajari administrasi perkantoran, manajemen bisnis, kearsipan, dan pelayanan pelanggan.',
    details: ['Administrasi Perkantoran', 'Manajemen Bisnis', 'Kearsipan', 'Customer Service']
  }
};

// ===== DAFTAR JURUSAN UNTUK TOMBOL =====
const jurusanList = ['RPL', 'TJAT', 'Akuntansi', 'DKV', 'Manajemen Perkantoran'];

const LandingPage = () => {
  const [activeJurusan, setActiveJurusan] = useState('RPL');
  const currentProgram = programData[activeJurusan];
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleTabChange = (jurusan) => {
    if (jurusan === activeJurusan || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveJurusan(jurusan);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="landing-page">
      
      {/* ============================================= */}
      {/* SECTION 1: HERO (KONTEN TENGAH) */}
      {/* ============================================= */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-welcome">Selamat Datang di</span>
            <br />
            <span className="hero-school">SMK PGRI 2 Sidoarjo</span>
          </h1>
          <p className="hero-slogan">
            Mencerdaskan Generasi Unggul, Berkarakter, dan Siap Kerja
          </p>
        </div>

        {/* Gambar di bawah dengan oval */}
        <div className="hero-image-container">
          <div className="hero-image-wrapper">
            <img 
              src={ceweBertigaImg} 
              alt="SMK PGRI 2 Sidoarjo"
              className="hero-image-bottom"
            />
          </div>
          <div className="hero-image-strip"></div>
        </div>
      </section>

      {/* ============================================= */}
      {/* SECTION 2: MENGAPA MEMILIH SMK PGRI */}
      {/* ============================================= */}
      <section className="why-section">
        <div className="container">
          <div className="why-header">
            <h2 className="section-title">Mengapa Memilih SMK PGRI 2 Sidoarjo?</h2>
            <Link to="/ppdb" className="btn-ppdb-primary">
              Daftar PPDB Sekarang <ArrowRight size={18} />
            </Link>
          </div>

          <div className="why-grid">
            <div className="why-box">
              <div className="why-icon">
                <GraduationCap size={40} strokeWidth={1.5} />
              </div>
              <h3>Lulusan Siap Kerja</h3>
              <p>Kurikulum berbasis industri dengan magang di perusahaan ternama.</p>
            </div>
            <div className="why-box">
              <div className="why-icon">
                <Trophy size={40} strokeWidth={1.5} />
              </div>
              <h3>Prestasi Gemilang</h3>
              <p>Raih juara di berbagai kompetisi tingkat provinsi hingga nasional.</p>
            </div>
            <div className="why-box">
              <div className="why-icon">
                <Users size={40} strokeWidth={1.5} />
              </div>
              <h3>Guru Profesional</h3>
              <p>Tenaga pendidik bersertifikasi dengan pengalaman di industri.</p>
            </div>
            <div className="why-box">
              <div className="why-icon">
                <Building2 size={40} strokeWidth={1.5} />
              </div>
              <h3>Fasilitas Lengkap</h3>
              <p>Lab komputer, studio desain, jaringan, dan perpustakaan digital.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* SECTION 3: PROGRAM KEAHLIAN (TAB) */}
      {/* ============================================= */}
      <section className="program-section">
        <div className="container">
          <h2 className="section-title text-center">Program Keahlian</h2>

          {/* Tombol jurusan (oval) */}
          <div className="program-tabs">
            {jurusanList.map((jurusan) => (
              <Button
                key={jurusan}
                className={`program-tab ${activeJurusan === jurusan ? 'active' : ''}`}
                onClick={() => handleTabChange(jurusan)}
                variant={activeJurusan === jurusan ? 'primary' : 'secondary'}
              >
                {jurusan}
              </Button>
            ))}
          </div>

          {/* Konten dengan slide effect */}
          <div className={`program-content ${isTransitioning ? 'transitioning' : ''}`}>
            <div className="program-image-wrapper">
              <img 
                src={currentProgram.image} 
                alt={currentProgram.title}
                className="program-image"
              />
            </div>
            <div className="program-info">
              <h3>{currentProgram.title}</h3>
              <p>{currentProgram.description}</p>
              <ul className="program-details">
                {currentProgram.details.map((item, index) => (
                  <li key={index}> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;