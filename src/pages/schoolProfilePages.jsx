import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Target, 
  CheckCircle, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Building2,
  User,
  Calendar,
  Award,
  Home,
  ArrowLeft,
  Phone,
  FileText
} from 'lucide-react';

// Placeholder gambar (ganti dengan gambar asli sekolahmu)
import akreditasiImg from '../assets/akreditasi.png';
import strukturImg from '../assets/strukturOrganisasi.png';
import cewebajuputihImg from '../assets/cewebajuputih.png';

const ProfilSekolah = () => {
  const navigate = useNavigate();

  return (
    <div className="profil-page">
      <div className="container">

        {/* ============================================ */}
        {/* SECTION 1: PROFIL SEKOLAH (GAMBAR KIRI - TEKS KANAN) */}
        {/* ============================================ */}
        <section className="profil-section">
          <div className="profil-grid">
            <div className="profil-image-wrapper">
              <img 
                src={cewebajuputihImg} 
                alt="Profil SMK PGRI 2 Sidoarjo"
                className="profil-image"
              />
            </div>
            <div className="profil-text-wrapper">
              <h2 className="section-title">
                Profil Sekolah
              </h2>
              <p className="profil-paragraph">
                SMK PGRI 2 Sidoarjo adalah sekolah menengah kejuruan unggulan yang 
                berkomitmen mencetak generasi muda yang kompeten, berkarakter, dan 
                siap menghadapi dunia kerja. Berdiri sejak tahun 1985, sekolah ini 
                telah melahirkan ribuan lulusan yang sukses di berbagai bidang industri.
              </p>
              <p className="profil-paragraph">
                Dengan tenaga pendidik profesional dan fasilitas modern, kami 
                terus berinovasi dalam metode pembelajaran agar sesuai dengan 
                perkembangan zaman dan kebutuhan industri 4.0.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 2: VISI & MISI (KIRI: VISI + LOGO | KANAN: MISI + 1,2,3) */}
        {/* ============================================ */}
        <section className="visi-misi-section">
          <div className="visi-misi-grid">
            {/* KIRI: VISI */}
            <div className="visi-wrapper">
              <div className="visi-icon">
                <Target size={48} strokeWidth={1.5} />
              </div>
              <h3 className="visi-title">Visi</h3>
              <p className="visi-text">
                "Menjadi sekolah kejuruan yang unggul, berkarakter, dan 
                berdaya saing global di era digital."
              </p>
            </div>

            {/* KANAN: MISI (dengan angka 1, 2, 3...) */}
            <div className="misi-wrapper">
              <h3 className="misi-title">
                <CheckCircle size={24} className="misi-icon" />
                  Misi
              </h3>
              <ol className="misi-list">
                <li>
                  <span className="misi-number">1</span>
                  Menyelenggarakan pendidikan berbasis teknologi dan kewirausahaan.
                </li>
                <li>
                  <span className="misi-number">2</span>
                  Mengembangkan potensi siswa melalui kegiatan ekstrakurikuler 
                  dan pembinaan karakter.
                </li>
                <li>
                  <span className="misi-number">3</span>
                  Menjalin kerjasama dengan dunia industri untuk penyerapan 
                  lulusan dan magang.
                </li>
                <li>
                  <span className="misi-number">4</span>
                  Meningkatkan kualitas tenaga pendidik secara berkelanjutan.
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 3: AKREDITASI (GAMBAR KIRI - TEKS KANAN) */}
        {/* ============================================ */}
        <section className="akreditasi-section">
          <div className="profil-grid">
            <div className="profil-image-wrapper">
              <img 
                src={akreditasiImg} 
                alt="Akreditasi SMK PGRI 2 Sidoarjo"
                className="profil-image"
              />
            </div>
            <div className="profil-text-wrapper">
              <h2 className="section-title">

                Akreditasi
              </h2>
              <p className="profil-paragraph">
                SMK PGRI 2 Sidoarjo telah terakreditasi <strong>"A" (Unggul)</strong> 
                dari Badan Akreditasi Nasional Sekolah/Madrasah (BAN-S/M).
              </p>
              <p className="profil-paragraph">
                Penilaian ini mencakup kelengkapan kurikulum, kualitas tenaga pendidik, 
                sarana prasarana, manajemen sekolah, serta prestasi siswa. 
                Akreditasi "A" menandakan bahwa sekolah kami memenuhi standar 
                nasional pendidikan dengan sangat baik.
              </p>
              <div className="akreditasi-badge">
               
                Terakreditasi A (Unggul)
              </div>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 4: STRUKTUR SEKOLAH (TEKS KIRI - GAMBAR KANAN) */}
        {/* ============================================ */}
        <section className="struktur-section">
          <div className="profil-grid reverse">
            <div className="profil-text-wrapper">
              <h2 className="section-title">
                
                Struktur Organisasi Sekolah
              </h2>
              <p className="profil-paragraph">
                Struktur organisasi SMK PGRI 2 Sidoarjo disusun secara profesional 
                untuk memastikan pengelolaan sekolah yang efektif dan transparan.
              </p>
              <p className="profil-paragraph">
                Dipimpin oleh Kepala Sekolah, didukung oleh Wakil Kepala Sekolah 
                bidang Kurikulum, Kesiswaan, Sarpras, dan Humas, serta para 
                koordinator jurusan dan wali kelas yang berdedikasi.
              </p>
              <ul className="struktur-list">
                <li>
                  <User size={16} className="list-icon" />
                  Kepala Sekolah
                </li>
                <li>
                  <BookOpen size={16} className="list-icon" />
                  Wakil Kepala Kurikulum
                </li>
                <li>
                  <Users size={16} className="list-icon" />
                  Wakil Kepala Kesiswaan
                </li>
                <li>
                  <Building2 size={16} className="list-icon" />
                  Wakil Kepala Sarpras & Humas
                </li>
                <li>
                  <GraduationCap size={16} className="list-icon" />
                  Koordinator Jurusan & Guru
                </li>
              </ul>
            </div>
            <div className="profil-image-wrapper">
              <img 
                src={strukturImg} 
                alt="Struktur Organisasi SMK PGRI 2 Sidoarjo"
                className="profil-image"
              />
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* BAGIAN BAWAH: TOMBOL NAVIGASI */}
        {/* ============================================ */}
        
      </div>
    </div>
  );
};

export default ProfilSekolah;