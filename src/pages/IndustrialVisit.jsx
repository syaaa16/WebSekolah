import React, { useState } from 'react';
import Button from '../component/button';
import cewebajupinkImg from '../assets/cewebajupink.png';

// ===== DATA INDUSTRI (15) =====
const industriData = [
  {
    id: 1,
    nama: 'PT. Telkom Indonesia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Logo_Telkom_Indonesia.svg/1200px-Logo_Telkom_Indonesia.svg.png',
    alamat: 'Jl. Japati No.1, Bandung, Jawa Barat',
    deskripsi: 'Kerjasama dalam pengembangan jaringan telekomunikasi dan magang siswa bidang TJAT. Telkom Indonesia menyediakan fasilitas laboratorium jaringan untuk pembelajaran siswa.',
  },
  {
    id: 2,
    nama: 'PT. Pertamina',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Pertamina_logo.svg/1200px-Pertamina_logo.svg.png',
    alamat: 'Jl. Medan Merdeka Timur No.1A, Jakarta Pusat',
    deskripsi: 'Program magang dan kunjungan industri di bidang manajemen dan teknik. Pertamina membuka kesempatan bagi siswa untuk belajar langsung di lapangan.',
  },
  {
    id: 3,
    nama: 'Bank Mandiri',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Bank_Mandiri_logo_2016.svg/1200px-Bank_Mandiri_logo_2016.svg.png',
    alamat: 'Jl. Jenderal Sudirman No.2, Jakarta Selatan',
    deskripsi: 'Kerjasama praktik kerja lapangan untuk jurusan Akuntansi dan Manajemen Perkantoran. Bank Mandiri memberikan pelatihan perbankan bagi siswa.',
  },
  {
    id: 4,
    nama: 'PT. PLN (Persero)',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Logo_PLN_2020.svg/1200px-Logo_PLN_2020.svg.png',
    alamat: 'Jl. Trunojoyo No.135, Jakarta Selatan',
    deskripsi: 'Magang siswa bidang teknik dan administrasi perusahaan listrik negara. PLN memberikan wawasan tentang energi terbarukan dan distribusi listrik.',
  },
  {
    id: 5,
    nama: 'Gojek Indonesia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Gojek_logo_2019.svg/1200px-Gojek_logo_2019.svg.png',
    alamat: 'Jl. TB Simatupang No.3, Jakarta Selatan',
    deskripsi: 'Program magang di bidang teknologi informasi dan manajemen bisnis digital. Gojek memberikan pelatihan tentang ekonomi digital dan startup.',
  },
  {
    id: 6,
    nama: 'PT. Indofood Sukses Makmur',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Indofood_logo.svg/1200px-Indofood_logo.svg.png',
    alamat: 'Jl. Jenderal Sudirman No.29, Jakarta Selatan',
    deskripsi: 'Kerjasama magang dan kunjungan industri di bidang manajemen produksi dan rantai pasok. Indofood memberikan pengalaman di industri makanan.',
  },
  {
    id: 7,
    nama: 'Telkomsel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Telkomsel_Logo.svg/1200px-Telkomsel_Logo.svg.png',
    alamat: 'Jl. Jenderal Gatot Subroto No.52, Jakarta Selatan',
    deskripsi: 'Kerjasama pengembangan kompetensi siswa di bidang jaringan dan komunikasi. Telkomsel menyediakan akses pelatihan teknologi 5G.',
  },
  {
    id: 8,
    nama: 'PT. Astra International',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Astra_International_logo.svg/1200px-Astra_International_logo.svg.png',
    alamat: 'Jl. Gaya Motor Raya No.8, Jakarta Utara',
    deskripsi: 'Program magang di bidang teknik dan manajemen otomotif. Astra memberikan kesempatan belajar tentang teknologi otomotif terkini.',
  },
  {
    id: 9,
    nama: 'Tokopedia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Tokopedia_logo_2019.svg/1200px-Tokopedia_logo_2019.svg.png',
    alamat: 'Jl. TB Simatupang No.8, Jakarta Selatan',
    deskripsi: 'Kerjasama pengembangan e-commerce dan kewirausahaan digital. Tokopedia memberikan pelatihan tentang bisnis online dan marketplace.',
  },
  {
    id: 10,
    nama: 'PT. Unilever Indonesia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Unilever_Logo.svg/1200px-Unilever_Logo.svg.png',
    alamat: 'Jl. Jenderal Sudirman No.33, Jakarta Selatan',
    deskripsi: 'Magang dan kunjungan industri di bidang pemasaran dan manajemen rantai pasok. Unilever memberikan pengalaman di industri consumer goods.',
  },
  {
    id: 11,
    nama: 'PT. Bank Rakyat Indonesia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Bank_Rakyat_Indonesia_logo.svg/1200px-Bank_Rakyat_Indonesia_logo.svg.png',
    alamat: 'Jl. Jenderal Sudirman No.44, Jakarta Selatan',
    deskripsi: 'Program magang di bidang perbankan dan manajemen keuangan. BRI memberikan pelatihan tentang literasi keuangan dan perbankan syariah.',
  },
  {
    id: 12,
    nama: 'PT. Gudang Garam Tbk',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Gudang_Garam_logo.svg/1200px-Gudang_Garam_logo.svg.png',
    alamat: 'Jl. Semampir II No.1, Kediri, Jawa Timur',
    deskripsi: 'Kerjasama magang dan kunjungan industri di bidang manajemen operasional dan produksi. Gudang Garam memberikan pengalaman di industri manufaktur.',
  },
  {
    id: 13,
    nama: 'PT. Sinar Mas Group',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Sinar_Mas_logo.svg/1200px-Sinar_Mas_logo.svg.png',
    alamat: 'Jl. M.H. Thamrin No.9, Jakarta Pusat',
    deskripsi: 'Program magang di bidang agribisnis dan manajemen rantai pasok. Sinar Mas memberikan pengalaman di industri perkebunan dan pulp & paper.',
  },
  {
    id: 14,
    nama: 'PT. Garuda Indonesia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Garuda_Indonesia_logo.svg/1200px-Garuda_Indonesia_logo.svg.png',
    alamat: 'Bandara Soekarno-Hatta, Cengkareng, Banten',
    deskripsi: 'Kerjasama magang dan kunjungan industri di bidang manajemen transportasi dan pelayanan pelanggan. Garuda memberikan wawasan tentang industri penerbangan.',
  },
  {
    id: 15,
    nama: 'PT. Agung Podomoro Land',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Agung_Podomoro_Land_logo.svg/1200px-Agung_Podomoro_Land_logo.svg.png',
    alamat: 'Jl. MH Thamrin No.12, Jakarta Pusat',
    deskripsi: 'Program magang di bidang manajemen properti dan konstruksi. Agung Podomoro memberikan pengalaman di industri real estate dan pembangunan.',
  },
];

// ===== KOMPONEN PAGINATION =====
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="pagination">
      <Button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} variant="outline" className="pagination-btn">
        ‹
      </Button>
      {[...Array(totalPages)].map((_, i) => (
        <Button
          key={i}
          className={currentPage === i + 1 ? 'active' : ''}
          onClick={() => onPageChange(i + 1)}
          variant="outline"
        >
          {i + 1}
        </Button>
      ))}
      <Button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} variant="outline" className="pagination-btn">
        ›
      </Button>
    </div>
  );
};

// ===== KOMPONEN UTAMA =====
const HubunganIndustri = () => {
  // Paginasi: 5 item per halaman → 3 halaman (5,5,5)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(industriData.length / itemsPerPage);
  const indexLast = currentPage * itemsPerPage;
  const indexFirst = indexLast - itemsPerPage;
  const currentIndustri = industriData.slice(indexFirst, indexLast);

  return (
    <div className="industri-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-industri">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src={cewebajupinkImg} 
              alt="Hubungan Industri SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Hubungan Industri</h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo menjalin kerjasama dengan berbagai industri terkemuka 
              untuk mendukung proses pembelajaran dan penyerapan lulusan.
            </p>
            <p className="hero-desc">
              Melalui program magang, kunjungan industri, dan kerjasama lainnya, 
              siswa mendapatkan pengalaman langsung dan kesiapan kerja yang matang.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: DAFTAR INDUSTRI */}
      {/* ============================================ */}
      <section className="industri-grid-section">
        <div className="container">
          <h2 className="industri-section-title">Mitra Industri Kami</h2>
          <p className="industri-section-desc">
            Berbagai perusahaan dan instansi yang telah menjalin kerjasama dengan SMK PGRI 2 Sidoarjo.
          </p>

          <div className="industri-grid">
            {currentIndustri.map((item) => (
              <div className="industri-card" key={item.id}>
                <div className="industri-logo-wrapper">
                  <img 
                    src={item.logo} 
                    alt={item.nama}
                    className="industri-logo"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150x150/2563eb/ffffff?text=Logo';
                    }}
                  />
                </div>
                <div className="industri-content">
                  <h3 className="industri-nama">{item.nama}</h3>
                  <p className="industri-alamat">📍 {item.alamat}</p>
                  <p className="industri-deskripsi">{item.deskripsi}</p>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

    </div>
  );
};

export default HubunganIndustri;