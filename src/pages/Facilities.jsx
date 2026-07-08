import React, { useState } from 'react';
import Button from '../component/button';

// ===== DATA FASILITAS (dari gambar) =====
const fasilitasData = [
  {
    id: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmz1bnMdqYU-NEBAl64J8WbQ5nU3tNxRBm-Bj0A9OJZA&s=10',
    title: 'Gedung Milik Sendiri',
    description: 'Bangunan sekolah yang dimiliki secara mandiri dengan lingkungan yang nyaman dan representatif.',
  },
  {
    id: 2,
    image: 'https://sman1sampang.sch.id/wp-content/uploads/2020/11/WhatsApp-Image-2019-05-12-at-12.43.44-1-768x576.jpeg',
    title: 'Ruang Kelas Ber-AC',
    description: 'Setiap ruang kelas dilengkapi dengan AC, proyektor, dan sarana pembelajaran modern.',
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/lab-komputer/400/300',
    title: '4 Lab Komputer',
    description: 'Terdapat 4 laboratorium komputer dengan spesifikasi tinggi untuk mendukung pembelajaran IT.',
  },
  {
    id: 4,
    image: 'https://picsum.photos/seed/lab-iot/400/300',
    title: 'Lab IoT',
    description: 'Laboratorium Internet of Things untuk pembelajaran teknologi terkini dan inovasi digital.',
  },
  {
    id: 5,
    image: 'https://picsum.photos/seed/lab-telkom/400/300',
    title: 'Lab Telkom',
    description: 'Laboratorium jaringan dan telekomunikasi bekerja sama dengan Telkom Indonesia.',
  },
  {
    id: 6,
    image: 'https://picsum.photos/seed/studio-foto-film/400/300',
    title: 'Studio Foto dan Film',
    description: 'Studio multimedia untuk pembelajaran fotografi, videografi, dan produksi konten kreatif.',
  },
  {
    id: 7,
    image: 'https://picsum.photos/seed/tefa/400/300',
    title: 'Teaching Factory (TEFA)',
    description: 'Fasilitas produksi dan pelatihan berbasis industri untuk pengalaman kerja nyata.',
  },
  {
    id: 8,
    image: 'https://picsum.photos/seed/tuk-bisnis/400/300',
    title: 'TUK Bisnis dan Manajemen',
    description: 'Tempat Uji Kompetensi untuk bidang bisnis dan manajemen dengan standar industri.',
  },
  {
    id: 9,
    image: 'https://picsum.photos/seed/lsp/400/300',
    title: 'LSP',
    description: 'Lembaga Sertifikasi Profesi untuk pengakuan kompetensi siswa secara nasional.',
  },
  {
    id: 10,
    image: 'https://picsum.photos/seed/aula/400/300',
    title: 'Aula',
    description: 'Ruang serbaguna untuk kegiatan upacara, seminar, pentas seni, dan pertemuan sekolah.',
  },
];

// ===== JUMLAH ITEM PER HALAMAN =====
const ITEMS_PER_PAGE = 3;

const Fasilitas = () => {
  const [currentPage, setCurrentPage] = useState(1);

  // Hitung total halaman
  const totalPages = Math.ceil(fasilitasData.length / ITEMS_PER_PAGE);

  // Ambil data untuk halaman saat ini
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentItems = fasilitasData.slice(startIndex, endIndex);

  // Fungsi untuk ganti halaman
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="fasilitas-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-fasilitas">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src="https://picsum.photos/seed/fasilitas-hero/600/400" 
              alt="Fasilitas SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Fasilitas Sekolah</h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo dilengkapi dengan berbagai fasilitas modern dan 
              lengkap untuk mendukung proses belajar mengajar yang berkualitas.
            </p>
            <p className="hero-desc">
              Dari laboratorium canggih hingga ruang kelas yang nyaman, semua 
              dirancang untuk menciptakan lingkungan belajar yang optimal bagi 
              siswa dalam mengembangkan potensi mereka.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: GRID FASILITAS (DENGAN PAGINASI) */}
      {/* ============================================ */}
      <section className="fasilitas-grid-section">
        <div className="container">
          <h2 className="fasilitas-section-title">
            Fasilitas Unggulan SMK PGRI 2 Sidoarjo
          </h2>
          <p className="fasilitas-section-desc">
            Berbagai fasilitas modern dan lengkap untuk mendukung pembelajaran siswa.
          </p>

          {/* Grid 3 kolom */}
          <div className="fasilitas-grid">
            {currentItems.map((item) => (
              <div className="fasilitas-card" key={item.id}>
                <div className="fasilitas-image-wrapper">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="fasilitas-image"
                  />
                </div>
                <div className="fasilitas-content">
                  <h3 className="fasilitas-title">{item.title}</h3>
                  <p className="fasilitas-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Paginasi */}
          {totalPages > 1 && (
            <div className="pagination">
              <Button 
                className="pagination-btn"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                variant="outline"
              >
                «
              </Button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => goToPage(page)}
                  variant="outline"
                >
                  {page}
                </Button>
              ))}
              
              <Button 
                className="pagination-btn"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                variant="outline"
              >
                »
              </Button>
            </div>
          )}

          {/* Info halaman */}
          <p className="pagination-info">
            Menampilkan {startIndex + 1} - {Math.min(endIndex, fasilitasData.length)} dari {fasilitasData.length} fasilitas
          </p>
        </div>
      </section>

    </div>
  );
};

export default Fasilitas;