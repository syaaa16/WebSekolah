import React from 'react';
import Button from '../component/button';
import { 
  FileText, 
  ClipboardCheck, 
  Users, 
  Award,
  Phone,
  Calendar,
  CheckCircle,
  ArrowRight,
  Send,
  GraduationCap,
  Building2,
  BookOpen,
  CreditCard,
  UserCheck,
  School,
  MapPin
} from 'lucide-react';

const Ppdb = () => {
  // Nomor WhatsApp tujuan
  const waNumber = '6281234567890'; // Ganti dengan nomor WA sekolah
  const waMessage = 'Halo%20saya%20ingin%20mendaftar%20PPDB%20SMK%20PGRI%202%20Sidoarjo';

  return (
    <div className="ppdb-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-ppdb">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src="https://picsum.photos/seed/ppdb-hero/600/400" 
              alt="PPDB SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">
              Penerimaan Peserta Didik Baru
            </h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo membuka pendaftaran peserta didik baru untuk 
              tahun ajaran 2025/2026. Bergabunglah dengan sekolah unggulan yang 
              mencetak generasi berkarakter dan siap kerja.
            </p>
            <p className="hero-desc">
              Dengan berbagai program keahlian dan fasilitas lengkap, kami siap 
              membimbingmu menuju masa depan yang cerah.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: ALUR PENDAFTARAN (STEP BY STEP) */}
      {/* ============================================ */}
      <section className="alur-section">
        <div className="container">
          <h2 className="alur-title">Alur Pendaftaran PPDB</h2>
          <p className="alur-subtitle">
            Ikuti langkah-langkah berikut untuk menjadi bagian dari SMK PGRI 2 Sidoarjo
          </p>

          <div className="alur-steps">
            {/* Step 1: Pendaftaran */}
            <div className="alur-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="step-title">
                  <FileText size={22} className="step-icon" />
                  Pendaftaran
                </h3>
                <p className="step-desc">
                  Calon peserta didik melakukan pendaftaran secara online melalui 
                  website resmi sekolah atau datang langsung ke kantor PPDB. 
                  Mengisi formulir pendaftaran dan melengkapi berkas persyaratan.
                </p>
                <div className="step-details">
                  <span className="detail-tag">
                    <FileText size={14} /> Formulir Online
                  </span>
                  <span className="detail-tag">
                    <ClipboardCheck size={14} /> Berkas Persyaratan
                  </span>
                  <span className="detail-tag">
                    <CreditCard size={14} /> Biaya Pendaftaran
                  </span>
                </div>
              </div>
            </div>

            {/* Step 2: Daftar Ulang */}
            <div className="alur-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="step-title">
                  <UserCheck size={22} className="step-icon" />
                  Daftar Ulang
                </h3>
                <p className="step-desc">
                  Setelah dinyatakan lolos seleksi, calon peserta didik melakukan 
                  daftar ulang dengan melengkapi administrasi dan pembayaran 
                  uang pangkal/SPP awal.
                </p>
                <div className="step-details">
                  <span className="detail-tag">
                    <ClipboardCheck size={14} /> Verifikasi Data
                  </span>
                  <span className="detail-tag">
                    <CreditCard size={14} /> Pembayaran
                  </span>
                  <span className="detail-tag">
                    <School size={14} /> Pengambilan Seragam
                  </span>
                </div>
              </div>
            </div>

            {/* Step 3: Penerimaan */}
            <div className="alur-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="step-title">
                  <Award size={22} className="step-icon" />
                  Penerimaan
                </h3>
                <p className="step-desc">
                  Calon peserta didik resmi diterima sebagai siswa SMK PGRI 2 Sidoarjo. 
                  Mengikuti kegiatan MPLS (Masa Pengenalan Lingkungan Sekolah) 
                  dan memulai kegiatan belajar mengajar.
                </p>
                <div className="step-details">
                  <span className="detail-tag">
                    <CheckCircle size={14} /> Pengumuman
                  </span>
                  <span className="detail-tag">
                    <BookOpen size={14} /> MPLS
                  </span>
                  <span className="detail-tag">
                    <School size={14} /> Mulai Belajar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 3: AJAKAN PENDAFTARAN */}
      {/* ============================================ */}
      <section className="ajakan-section">
        <div className="container">
          <div className="ajakan-content">
            <h2 className="ajakan-title">
              Bergabunglah Menjadi Bagian Dari Keluarga Besar 
              <br />
              <span className="highlight">SMK PGRI 2 Sidoarjo!</span>
            </h2>
            <p className="ajakan-desc">
              Daftarkan dirimu sekarang dan raih masa depan cerah bersama kami.
              Kuota terbatas, segera daftarkan diri Anda!
            </p>
            <button 
              as="a"
              href={`https://wa.me/${waNumber}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-daftar-wa"
              
            >
              <Send size={20} />
              Daftar Sekarang via WhatsApp
            </button>
            <p className="ajakan-call">
              <Phone size={16} />
              Atau hubungi kami di: <strong>+62 812-3456-7890</strong>
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Ppdb;