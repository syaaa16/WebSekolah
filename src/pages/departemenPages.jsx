import React, { useState } from 'react';
import { 
  Award, 
  Briefcase, 
  Lightbulb, 
  Star,
  CheckCircle,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';
import cowobajubiruImg from '../assets/cowobajubiru.png';
import cewebajuputihImg from '../assets/cewebajuputih.png';
import cewebajupinkImg from '../assets/cewebajupink.png';
import cewebajuorenImg from '../assets/cewebajuoren.png';

// ===== DATA PROGRAM KEAHLIAN =====
const programData = {
  RPL: {
    title: 'Rekayasa Perangkat Lunak',
    image: cowobajubiruImg,
    description: 'Mempelajari pengembangan perangkat lunak, pemrograman web, mobile, dan desain sistem informasi. Lulusan siap menjadi programmer, web developer, atau software engineer.',
    kompetensi: [
      'Pemrograman Web (HTML, CSS, JS, PHP)',
      'Mobile Development (Android & iOS)',
      'Database Management (MySQL, PostgreSQL)',
      'UI/UX Design',
      'Framework (Laravel, React, Vue.js)',
      'DevOps & Cloud Computing'
    ],
    proyek: [
      'Aplikasi E-Learning Sekolah',
      'Sistem Informasi Perpustakaan Digital',
      'Aplikasi Mobile PPDB Online',
      'Website Profil Sekolah Interaktif'
    ],
    pencapaian: [
      'Juara 1 Lomba Coding Nasional 2024',
      'Juara 2 Hackathon Jawa Timur 2023',
      'Best Project IT Competition 2024',
      'Lulusan terserap di perusahaan IT ternama'
    ]
  },
  TJAT: {
    title: 'Teknik Jaringan Akses Telekomunikasi',
    image: cewebajuputihImg,
    description: 'Mempelajari instalasi, konfigurasi, dan pemeliharaan jaringan telekomunikasi, fiber optik, dan perangkat jaringan modern.',
    kompetensi: [
      'Instalasi Jaringan Fiber Optik',
      'Konfigurasi Server & Jaringan',
      'Keamanan Jaringan (Network Security)',
      'Telekomunikasi Seluler',
      'IoT (Internet of Things)',
      'Cloud Infrastructure'
    ],
    proyek: [
      'Instalasi Jaringan Sekolah Berbasis Fiber Optik',
      'Sistem Monitoring IoT untuk Smart Farming',
      'Konfigurasi Server Cloud Sekolah',
      'Jaringan Komunikasi Antar Gedung'
    ],
    pencapaian: [
      'Juara 1 Lomba Jaringan Tingkat Provinsi 2024',
      'Sertifikasi Cisco CCNA',
      'Kolaborasi dengan Telkom untuk Praktik Kerja',
      'Lulusan bekerja di perusahaan telekomunikasi'
    ]
  },
  Akuntansi: {
    title: 'Akuntansi dan Keuangan Lembaga',
    image: cewebajupinkImg,
    description: 'Mempelajari pencatatan keuangan, pembukuan, perpajakan, dan pengelolaan keuangan perusahaan.',
    kompetensi: [
      'Akuntansi Dasar & Lanjutan',
      'Manajemen Keuangan',
      'Perpajakan (PPh, PPN)',
      'Software Akuntansi (MYOB, Accurate)',
      'Audit Internal',
      'Analisis Laporan Keuangan'
    ],
    proyek: [
      'Penyusunan Laporan Keuangan UMKM',
      'Sistem Informasi Akuntansi Sederhana',
      'Analisis Kelayakan Usaha',
      'Perencanaan Anggaran Sekolah'
    ],
    pencapaian: [
      'Juara 1 Kompetisi Akuntansi 2024',
      'Sertifikasi MYOB Accounting',
      'Magang di Kantor Akuntan Publik',
      'Lulusan terserap di perusahaan dan bank'
    ]
  },
  DKV: {
    title: 'Desain Komunikasi Visual',
    image: cewebajuorenImg,
    description: 'Mempelajari desain grafis, multimedia, animasi, dan branding untuk kebutuhan industri kreatif.',
    kompetensi: [
      'Desain Grafis (Adobe Photoshop, Illustrator)',
      'Animasi 2D/3D (Blender, After Effects)',
      'Videografi & Editing',
      'Branding & Identitas Visual',
      'UI/UX Design',
      'Motion Graphics'
    ],
    proyek: [
      'Perancangan Branding UMKM Lokal',
      'Animasi Promosi Sekolah',
      'Video Profil Sekolah',
      'Pameran Karya Desain Siswa'
    ],
    pencapaian: [
      'Juara 1 Lomba Desain Grafis Nasional 2024',
      'Juara 2 Animasi Competition 2023',
      'Kolaborasi dengan Brand Ternama',
      'Lulusan bekerja di industri kreatif'
    ]
  },
  'Manajemen Perkantoran': {
    title: 'Manajemen Perkantoran dan Layanan Bisnis',
    image: cowobajubiruImg,
    description: 'Mempelajari administrasi perkantoran, manajemen bisnis, kearsipan, dan pelayanan pelanggan.',
    kompetensi: [
      'Administrasi Perkantoran',
      'Manajemen Bisnis & Kewirausahaan',
      'Kearsipan Digital',
      'Customer Service Excellence',
      'Manajemen Event',
      'Komunikasi Bisnis'
    ],
    proyek: [
      'Perencanaan Event Sekolah',
      'Sistem Administrasi Digital',
      'Program Pengembangan UMKM',
      'Customer Service Training'
    ],
    pencapaian: [
      'Juara 1 Lomba Administrasi Perkantoran 2024',
      'Sertifikasi Customer Service Professional',
      'Kerjasama dengan Perusahaan Multi Nasional',
      'Lulusan bekerja di berbagai perusahaan ternama'
    ]
  }
};

// ===== DAFTAR JURUSAN =====
const jurusanList = ['RPL', 'TJAT', 'Akuntansi', 'DKV', 'Manajemen Perkantoran'];

// ===== KOMPONEN UTAMA =====
const ProfilJurusan = () => {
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
    <div className="profil-jurusan-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-jurusan">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src={cewebajupinkImg} 
              alt="Profil Jurusan SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Profil Jurusan</h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo menyediakan 5 program keahlian unggulan yang 
              dirancang untuk mempersiapkan siswa menghadapi dunia kerja dengan 
              kompetensi yang mumpuni dan berdaya saing tinggi.
            </p>
            <p className="hero-desc">
              Setiap jurusan dilengkapi dengan fasilitas modern, kurikulum berbasis 
              industri, dan tenaga pengajar profesional yang siap membimbing siswa 
              menuju kesuksesan karir.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: DETAIL JURUSAN */}
      {/* ============================================ */}
      <section className="jurusan-detail-section">
        <div className="container">
          
          {/* Tombol Jurusan (Oval) */}
          <div className="jurusan-tabs">
            {jurusanList.map((jurusan) => (
              <button
                key={jurusan}
                className={`jurusan-tab ${activeJurusan === jurusan ? 'active' : ''}`}
                onClick={() => handleTabChange(jurusan)}
              >
                {jurusan === 'Manajemen Perkantoran' ? 'Manajemen Perkantoran' : jurusan}
              </button>
            ))}
          </div>

          {/* Konten Jurusan */}
          <div className={`jurusan-content ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Gambar Kiri */}
            <div className="jurusan-image-wrapper">
              <img 
                src={currentProgram.image} 
                alt={currentProgram.title}
                className="jurusan-image"
              />
            </div>

            {/* Info Kanan */}
            <div className="jurusan-info">
              <h2 className="jurusan-title">{currentProgram.title}</h2>
              <p className="jurusan-description">{currentProgram.description}</p>

              {/* Kompetensi Utama */}
              <div className="jurusan-detail-block">
                <h3 className="detail-block-title">
                  <Award size={20} className="block-icon" />
                  Kompetensi Utama
                </h3>
                <ul className="detail-list">
                  {currentProgram.kompetensi.map((item, index) => (
                    <li key={index}>
                      <CheckCircle size={16} className="list-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Proyek Unggulan */}
              <div className="jurusan-detail-block">
                <h3 className="detail-block-title">
                  <Lightbulb size={20} className="block-icon" />
                  Proyek Unggulan
                </h3>
                <ul className="detail-list">
                  {currentProgram.proyek.map((item, index) => (
                    <li key={index}>
                      <Briefcase size={16} className="list-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pengalaman & Pencapaian */}
              <div className="jurusan-detail-block">
                <h3 className="detail-block-title">
                  <Star size={20} className="block-icon" />
                  Pengalaman & Pencapaian
                </h3>
                <ul className="detail-list">
                  {currentProgram.pencapaian.map((item, index) => (
                    <li key={index}>
                      <TrendingUp size={16} className="list-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ProfilJurusan;