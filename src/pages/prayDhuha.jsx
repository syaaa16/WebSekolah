import React, { useState } from 'react';
import Button from '../component/button';

// ===== DATA GAMBAR SHOLAT DHUHA =====
const galleryImages = [
  {
    id: 1,
    src: 'https://picsum.photos/seed/dhuha1/600/450',
    alt: 'Sholat Dhuha 1',
  },
  {
    id: 2,
    src: 'https://picsum.photos/seed/dhuha2/600/450',
    alt: 'Sholat Dhuha 2',
  },
  {
    id: 3,
    src: 'https://picsum.photos/seed/dhuha3/600/450',
    alt: 'Sholat Dhuha 3',
  },
  {
    id: 4,
    src: 'https://picsum.photos/seed/dhuha4/600/450',
    alt: 'Sholat Dhuha 4',
  },
  {
    id: 5,
    src: 'https://picsum.photos/seed/dhuha5/600/450',
    alt: 'Sholat Dhuha 5',
  },
  {
    id: 6,
    src: 'https://picsum.photos/seed/dhuha6/600/450',
    alt: 'Sholat Dhuha 6',
  },
];

const SholatDhuha = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
      setIsTransitioning(false);
    }, 300);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      setIsTransitioning(false);
    }, 300);
  };

  const goToImage = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 300);
  };

  // Ambil gambar saat ini, sebelumnya, dan selanjutnya untuk efek tumpukan
  const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  const nextIndex = (currentIndex + 1) % galleryImages.length;

  return (
    <div className="dhuha-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-dhuha">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src="https://picsum.photos/seed/dhuha-hero/600/400" 
              alt="Sholat Dhuha SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Sholat Dhuha & Kegiatan Keagamaan</h1>
            <p className="hero-desc">
              SMK PGRI 2 Sidoarjo membiasakan siswa untuk melaksanakan sholat dhuha 
              secara berjamaah setiap pagi sebelum memulai kegiatan belajar mengajar.
            </p>
            <p className="hero-desc">
              Kegiatan ini bertujuan untuk membentuk karakter religius, disiplin, 
              dan meningkatkan ketakwaan siswa kepada Allah SWT.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: GALLERY (GAMBAR KANAN - TEKS KIRI) */}
      {/* ============================================ */}
      <section className="gallery-dhuha">
        <div className="gallery-grid">
          {/* KIRI: Teks */}
          <div className="gallery-text-wrapper">
            <h2 className="gallery-title">Momen Sholat Dhuha Bersama</h2>
            <p className="gallery-desc">
              Setiap pagi, siswa dan guru melaksanakan sholat dhuha berjamaah 
              di mushola sekolah. Kegiatan ini menjadi rutinitas yang membawa 
              ketenangan dan keberkahan sebelum memulai aktivitas belajar.
            </p>
            <p className="gallery-desc">
              Dengan suasana yang khusyuk, siswa diajarkan untuk memulai hari 
              dengan ibadah dan doa, sehingga lebih fokus dan bersemangat 
              dalam menuntut ilmu.
            </p>
            
          </div>

          {/* KANAN: Gambar dengan efek tumpukan */}
          <div className="gallery-image-wrapper">
            <div className="image-stack">
              {/* Gambar sebelumnya (di belakang) */}
              <div 
                className="stack-image stack-prev"
                onClick={() => goToImage(prevIndex)}
              >
                <img src={galleryImages[prevIndex].src} alt={galleryImages[prevIndex].alt} />
              </div>

              {/* Gambar saat ini (di tengah) */}
              <div 
                className={`stack-image stack-current ${isTransitioning ? 'transitioning' : ''}`}
                onClick={handleNext}
              >
                <img src={galleryImages[currentIndex].src} alt={galleryImages[currentIndex].alt} />
                <div className="click-hint">Klik untuk mengganti</div>
              </div>

              {/* Gambar selanjutnya (di depan) */}
              <div 
                className="stack-image stack-next"
                onClick={() => goToImage(nextIndex)}
              >
                <img src={galleryImages[nextIndex].src} alt={galleryImages[nextIndex].alt} />
              </div>
            </div>

            {/* Tombol navigasi */}
            <div className="gallery-nav">
              <button onClick={handlePrev} className="nav-btn prev-btn">
                ‹
              </button>
              <div className="nav-dots">
                {galleryImages.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => goToImage(index)}
                  />
                ))}
              </div>
              <Button onClick={handleNext} className="nav-btn next-btn">
                ›
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default SholatDhuha;