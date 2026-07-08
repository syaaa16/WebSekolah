import React from 'react';
import { BookOpen, Book, BookMarked } from 'lucide-react';
import cewebajuorenImg from '../assets/cewebajuoren.png';

const Akomodasi = () => {
  return (
    <div className="akomodasi-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-akomodasi">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src={cewebajuorenImg} 
              alt="Akomodasi SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Akomodasi & Biaya Pendidikan</h1>
            <p className="hero-desc">
              Kami memahami bahwa setiap siswa memiliki kebutuhan yang berbeda. 
              SMK PGRI 2 Sidoarjo menyediakan informasi lengkap mengenai biaya 
              pendidikan untuk membantu perencanaan keuangan siswa dan orang tua.
            </p>
            <p className="hero-desc">
              Dengan fasilitas pendukung dan lingkungan yang nyaman, kami 
              berkomitmen untuk mendukung proses belajar mengajar yang optimal.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: BIAYA SPP PER KELAS */}
      {/* ============================================ */}
      <section className="spp-section">
        <div className="container">
          <h2 className="spp-section-title">
            Rincian Biaya SPP per Kelas
          </h2>
          <p className="spp-section-desc">
            Biaya SPP per bulan untuk setiap tingkatan kelas di SMK PGRI 2 Sidoarjo.
          </p>

          <div className="spp-grid">
            {/* KELAS 10 */}
            <div className="spp-card">
              <div className="spp-card-icon">
                <BookOpen size={32} strokeWidth={1.5} />
              </div>
              <h3 className="spp-card-title">Kelas X</h3>
              <p className="spp-card-desc">Biaya SPP per bulan untuk siswa kelas 10</p>
              <div className="spp-harga">Rp250.000</div>
              <span className="spp-periode">/ bulan</span>
            </div>

            {/* KELAS 11 */}
            <div className="spp-card">
              <div className="spp-card-icon">
                <Book size={32} strokeWidth={1.5} />
              </div>
              <h3 className="spp-card-title">Kelas XI</h3>
              <p className="spp-card-desc">Biaya SPP per bulan untuk siswa kelas 11</p>
              <div className="spp-harga">Rp325.000</div>
              <span className="spp-periode">/ bulan</span>
            </div>

            {/* KELAS 12 */}
            <div className="spp-card">
              <div className="spp-card-icon">
                <BookMarked size={32} strokeWidth={1.5} />
              </div>
              <h3 className="spp-card-title">Kelas XII</h3>
              <p className="spp-card-desc">Biaya SPP per bulan untuk siswa kelas 12</p>
              <div className="spp-harga">Rp400.000</div>
              <span className="spp-periode">/ bulan</span>
            </div>
          </div>

          {/* Catatan tambahan */}
          <p className="spp-note">
            * Biaya SPP sudah termasuk uang kegiatan dan fasilitas sekolah. 
            Pembayaran dapat dilakukan per bulan atau per semester.
          </p>
        </div>
      </section>

    </div>
  );
};

export default Akomodasi;