import React from 'react';
import anchorImg from '../assets/anchor.png';
import muaythaiImg from '../assets/muaythai.png';
import paintingImg from '../assets/painting.png';
import sepakBolaImg from '../assets/sepakBola.png';
import debutImg from '../assets/debut.png';
import cewebajupinkImg from '../assets/cewebajupink.png';

// ===== DATA PRESTASI (BISA DITAMBAH) =====
const prestasiData = [
  {
    id: 1,
    image: anchorImg,
    title: 'Juara 2 News Anchor English',
    description: 'Lomba News Anchor Bahasa Inggris tingkat Provinsi Jawa Timur 2024.',
    category: 'Bahasa',
  },
  {
    id: 2,
    image: muaythaiImg,
    title: 'Juara 1 Pencak Silat',
    description: 'Kejuaraan Pencak Silat antar sekolah se-Jawa Timur kategori putra.',
    category: 'Olahraga',
  },
  {
    id: 3,
    image: paintingImg,
    title: 'Juara 1 Seni Solo Putri',
    description: 'Lomba Seni Tari Solo Putri tingkat Kabupaten Sidoarjo.',
    category: 'Seni & Budaya',
  },
  {
    id: 4,
    image: anchorImg,
    title: 'Juara 3 Robotik Nasional',
    description: 'Kompetisi Robotik tingkat Nasional di Jakarta 2024.',
    category: 'Teknologi',
  },
  {
    id: 5,
    image: sepakBolaImg,
    title: 'Juara 1 Futsal',
    description: 'Turnamen Futsal se-Sidoarjo tingkat SMK/SMA.',
    category: 'Olahraga',
  },
  {
    id: 6,
    image: debutImg,
    title: 'Juara 2 Debat Bahasa Indonesia',
    description: 'Lomba Debat tingkat Provinsi Jawa Timur 2024.',
    category: 'Bahasa',
  },
];

const Prestasi = () => {
  return (
    <div className="prestasi-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-prestasi">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src={cewebajupinkImg} 
              alt="Prestasi SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Prestasi SMK PGRI 2 Sidoarjo</h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo terus berkomitmen untuk mencetak generasi unggul 
              yang berprestasi di berbagai bidang. Kami bangga dengan capaian siswa-siswi 
              kami yang telah mengharumkan nama sekolah di tingkat kabupaten, provinsi, 
              hingga nasional.
            </p>
            <p className="hero-desc">
              Berbagai prestasi telah diraih dalam bidang akademik, olahraga, seni, 
              dan teknologi. Semua ini adalah bukti dedikasi dan kerja keras seluruh 
              warga sekolah.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: GRID PRESTASI SISWA */}
      {/* ============================================ */}
      <section className="prestasi-grid-section">
        <div className="container">
          <h2 className="prestasi-section-title">
            Prestasi Siswa SMK PGRI 2 Sidoarjo
          </h2>
          <p className="prestasi-section-desc">
            Berbagai pencapaian membanggakan yang telah diraih oleh siswa-siswi kami.
          </p>

          <div className="prestasi-grid">
            {prestasiData.map((item) => (
              <div className="prestasi-card" key={item.id}>
                <div className="prestasi-image-wrapper">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="prestasi-image"
                  />
                  <span className="prestasi-category">{item.category}</span>
                </div>
                <div className="prestasi-content">
                  <h3 className="prestasi-title">{item.title}</h3>
                  <p className="prestasi-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Prestasi;