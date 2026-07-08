import React, { useState } from 'react';
import Button from '../component/button';

// ===== DATA KEPALA SEKOLAH =====
const kepalaSekolah = {
  nama: 'Abror S. Hum M.Pd',
  jabatan: 'Kepala Sekolah',
  foto: 'https://picsum.photos/seed/kepsek/400/500',
  deskripsi: 'Guru yang berfokus pada pengembangan karakter dan keterampilan digital siswa, khususnya di bidang jaringan komputer dan teknologi informasi.',
  pendidikan: 'S2 Pendidikan',
  keahlian: 'Manajemen Pendidikan & TI',
  motto: 'Belajar bukan sekadar mencari nilai, tapi membangun masa depan',
  email: 'abror@smkpgri2-sda.sch.id',
};

// ===== DATA WAKIL KEPALA SEKOLAH =====
const wakilData = [
  {
    id: 1,
    nama: 'Drs. Ahmad Fauzi',
    jabatan: 'Wakil Kepala Kurikulum',
    foto: 'https://picsum.photos/seed/wakil1/300/300',
  },
  {
    id: 2,
    nama: 'Siti Rahayu, S.Pd',
    jabatan: 'Wakil Kepala Kesiswaan',
    foto: 'https://picsum.photos/seed/wakil2/300/300',
  },
  {
    id: 3,
    nama: 'Bambang Sutrisno, S.T.',
    jabatan: 'Wakil Kepala Sarpras & Humas',
    foto: 'https://picsum.photos/seed/wakil3/300/300',
  },
];

// ===== DATA GURU PRODUKTIF & NON PRODUKTIF (20) =====
const guruData = [
  { id: 1, nama: 'David Wahyu Pratomo', jabatan: 'Guru Produktif - RPL', foto: 'https://picsum.photos/seed/guru1/300/300' },
  { id: 2, nama: 'Deyan Suprayogi', jabatan: 'Guru BK & Karakter', foto: 'https://picsum.photos/seed/guru2/300/300' },
  { id: 3, nama: 'Eliza Tyas Damayanti', jabatan: 'Guru Produktif - TJAT', foto: 'https://picsum.photos/seed/guru3/300/300' },
  { id: 4, nama: 'Ferina Kumala Dewi', jabatan: 'Guru Bahasa Inggris', foto: 'https://picsum.photos/seed/guru4/300/300' },
  { id: 5, nama: 'Agus Prasetyo', jabatan: 'Guru Produktif - DKV', foto: 'https://picsum.photos/seed/guru5/300/300' },
  { id: 6, nama: 'Rina Wati, S.Pd', jabatan: 'Guru Matematika', foto: 'https://picsum.photos/seed/guru6/300/300' },
  { id: 7, nama: 'Hendra Kurniawan', jabatan: 'Guru Produktif - Akuntansi', foto: 'https://picsum.photos/seed/guru7/300/300' },
  { id: 8, nama: 'Dewi Sartika, S.Sos', jabatan: 'Guru IPS', foto: 'https://picsum.photos/seed/guru8/300/300' },
  { id: 9, nama: 'Rudi Hartono', jabatan: 'Guru Produktif - Manajemen', foto: 'https://picsum.photos/seed/guru9/300/300' },
  { id: 10, nama: 'Maya Anggraini, S.Pd', jabatan: 'Guru Bahasa Indonesia', foto: 'https://picsum.photos/seed/guru10/300/300' },
  { id: 11, nama: 'Fajar Nugroho', jabatan: 'Guru Produktif - RPL', foto: 'https://picsum.photos/seed/guru11/300/300' },
  { id: 12, nama: 'Nia Kurniasih, S.Pd', jabatan: 'Guru PKN', foto: 'https://picsum.photos/seed/guru12/300/300' },
  { id: 13, nama: 'Eko Prasetyo', jabatan: 'Guru Produktif - TJAT', foto: 'https://picsum.photos/seed/guru13/300/300' },
  { id: 14, nama: 'Rina Aprilia', jabatan: 'Guru Seni Budaya', foto: 'https://picsum.photos/seed/guru14/300/300' },
  { id: 15, nama: 'Doni Saputra', jabatan: 'Guru Produktif - DKV', foto: 'https://picsum.photos/seed/guru15/300/300' },
  { id: 16, nama: 'Susi Susanti, S.Pd', jabatan: 'Guru Penjas', foto: 'https://picsum.photos/seed/guru16/300/300' },
  { id: 17, nama: 'Andi Wijaya', jabatan: 'Guru Produktif - Akuntansi', foto: 'https://picsum.photos/seed/guru17/300/300' },
  { id: 18, nama: 'Lina Marlina, S.Pd', jabatan: 'Guru Agama', foto: 'https://picsum.photos/seed/guru18/300/300' },
  { id: 19, nama: 'Bayu Samudra', jabatan: 'Guru Produktif - Manajemen', foto: 'https://picsum.photos/seed/guru19/300/300' },
  { id: 20, nama: 'Rini Wulandari, S.Pd', jabatan: 'Guru BK', foto: 'https://picsum.photos/seed/guru20/300/300' },
];

// ===== DATA STAFF & KARYAWAN (5) =====
const staffData = [
  { id: 1, nama: 'Slamet Riyadi', jabatan: 'Staff Administrasi', foto: 'https://picsum.photos/seed/staff1/300/300' },
  { id: 2, nama: 'Mulyani, S.E.', jabatan: 'Staff Keuangan', foto: 'https://picsum.photos/seed/staff2/300/300' },
  { id: 3, nama: 'Joko Susanto', jabatan: 'Staff Perpustakaan', foto: 'https://picsum.photos/seed/staff3/300/300' },
  { id: 4, nama: 'Rohmad', jabatan: 'Karyawan Kebersihan', foto: 'https://picsum.photos/seed/staff4/300/300' },
  { id: 5, nama: 'Sugeng', jabatan: 'Satpam', foto: 'https://picsum.photos/seed/staff5/300/300' },
];

// ===== KOMPONEN PAGINATION =====
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="pagination">
      <Button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} variant="outline" className="pagination-btn">‹</Button>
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
      <Button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} variant="outline" className="pagination-btn">›</Button>
    </div>
  );
};

// ===== KOMPONEN UTAMA =====
const ProfilGuru = () => {
  // Paginasi untuk Guru (20 item, 4 per halaman) → 5 halaman
  const [guruPage, setGuruPage] = useState(1);
  const itemsPerPageGuru = 4;
  const totalGuruPages = Math.ceil(guruData.length / itemsPerPageGuru);
  const indexGuruLast = guruPage * itemsPerPageGuru;
  const indexGuruFirst = indexGuruLast - itemsPerPageGuru;
  const currentGuru = guruData.slice(indexGuruFirst, indexGuruLast);

  // Paginasi untuk Staff (5 item, 4 per halaman) → 2 halaman
  const [staffPage, setStaffPage] = useState(1);
  const itemsPerPageStaff = 4;
  const totalStaffPages = Math.ceil(staffData.length / itemsPerPageStaff);
  const indexStaffLast = staffPage * itemsPerPageStaff;
  const indexStaffFirst = indexStaffLast - itemsPerPageStaff;
  const currentStaff = staffData.slice(indexStaffFirst, indexStaffLast);

  return (
    <div className="guru-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO */}
      {/* ============================================ */}
      <section className="hero-guru">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src="https://picsum.photos/seed/profil-guru-hero/600/400" 
              alt="Profil Guru SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Profil Guru & Tenaga Kependidikan</h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo didukung oleh tenaga pendidik dan kependidikan 
              yang profesional, berdedikasi, dan berkomitmen tinggi dalam 
              mencetak generasi unggul.
            </p>
            <p className="hero-desc">
              Dengan pengalaman dan keahlian di bidangnya, mereka siap 
              membimbing siswa menuju kesuksesan akademik dan karir.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: DAFTAR GURU */}
      {/* ============================================ */}
      <section className="guru-list-section">
        <div className="container">

          {/* ===== 1. KEPALA SEKOLAH ===== */}
          <h2 className="section-title">Kepala Sekolah</h2>
          <div className="kepsek-card">
            <div className="kepsek-image-wrapper">
              <img src={kepalaSekolah.foto} alt={kepalaSekolah.nama} className="kepsek-image" />
            </div>
            <div className="kepsek-info">
              <h3 className="kepsek-nama">{kepalaSekolah.nama}</h3>
              <p className="kepsek-jabatan">{kepalaSekolah.jabatan}</p>
              <p className="kepsek-deskripsi">{kepalaSekolah.deskripsi}</p>
              <div className="kepsek-details">
                <div>
                  <span className="label">Pendidikan Terakhir</span>
                  <span className="value">{kepalaSekolah.pendidikan}</span>
                </div>
                <div>
                  <span className="label">Bidang Keahlian</span>
                  <span className="value">{kepalaSekolah.keahlian}</span>
                </div>
                <div>
                  <span className="label">Jabatan/Posisi</span>
                  <span className="value">{kepalaSekolah.jabatan}</span>
                </div>
                <div>
                  <span className="label">Motto</span>
                  <span className="value motto">"{kepalaSekolah.motto}"</span>
                </div>
              </div>
              <div className="kepsek-kontak">
                📧 {kepalaSekolah.email}
              </div>
            </div>
          </div>

          {/* ===== 2. WAKIL KEPALA SEKOLAH ===== */}
          <h2 className="section-title" style={{ marginTop: '50px' }}>Wakil Kepala Sekolah</h2>
          <div className="wakil-grid">
            {wakilData.map((item) => (
              <div className="guru-card" key={item.id}>
                <div className="guru-image-wrapper">
                  <img src={item.foto} alt={item.nama} className="guru-image" />
                </div>
                <div className="guru-content">
                  <h3 className="guru-nama">{item.nama}</h3>
                  <p className="guru-jabatan">{item.jabatan}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ===== 3. GURU PRODUKTIF & NON PRODUKTIF ===== */}
          <h2 className="section-title" style={{ marginTop: '50px' }}>Guru Produktif & Non Produktif</h2>
          <div className="guru-grid">
            {currentGuru.map((item) => (
              <div className="guru-card" key={item.id}>
                <div className="guru-image-wrapper">
                  <img src={item.foto} alt={item.nama} className="guru-image" />
                </div>
                <div className="guru-content">
                  <h3 className="guru-nama">{item.nama}</h3>
                  <p className="guru-jabatan">{item.jabatan}</p>
                </div>
              </div>
            ))}
          </div>
          <Pagination
            currentPage={guruPage}
            totalPages={totalGuruPages}
            onPageChange={setGuruPage}
          />

          {/* ===== 4. STAFF & KARYAWAN ===== */}
          <h2 className="section-title" style={{ marginTop: '50px' }}>Staff & Karyawan</h2>
          <div className="guru-grid">
            {currentStaff.map((item) => (
              <div className="guru-card" key={item.id}>
                <div className="guru-image-wrapper">
                  <img src={item.foto} alt={item.nama} className="guru-image" />
                </div>
                <div className="guru-content">
                  <h3 className="guru-nama">{item.nama}</h3>
                  <p className="guru-jabatan">{item.jabatan}</p>
                </div>
              </div>
            ))}
          </div>
          <Pagination
            currentPage={staffPage}
            totalPages={totalStaffPages}
            onPageChange={setStaffPage}
          />

        </div>
      </section>

    </div>
  );
};

export default ProfilGuru;