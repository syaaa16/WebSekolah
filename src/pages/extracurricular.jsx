import React, { useState } from 'react';
import Button from '../component/button';

const ekstraData = [
  { 
    id: 1, 
    name: 'Paskibra', 
    image: 'https://picsum.photos/seed/paskib/400/300', 
    desc: 'Kegiatan latihan baris-berbaris dan pengibaran bendera. Paskibra melatih kedisiplinan, kerjasama tim, dan jiwa kepemimpinan siswa. Anggota Paskibra akan mendapatkan pelatihan intensif dalam baris-berbaris, tata upacara, dan pengibaran bendera yang akan berguna untuk berbagai kegiatan upacara di sekolah maupun di tingkat kecamatan dan kabupaten.' 
  },
  { 
    id: 2, 
    name: 'Drumband', 
    image: 'https://picsum.photos/seed/drumband/400/300', 
    desc: 'Latihan musik marching band untuk berbagai acara. Drumband mengajarkan siswa tentang musik, ritme, dan kolaborasi dalam tim. Siswa akan belajar memainkan berbagai alat musik seperti drum, terompet, dan alat musik tiup lainnya. Ekstrakurikuler ini sering tampil dalam berbagai acara sekolah dan perlombaan marching band antar sekolah.' 
  },
  { 
    id: 3, 
    name: 'Tari', 
    image: 'https://picsum.photos/seed/tari/400/300', 
    desc: 'Mempelajari tarian tradisional dan modern. Ekstrakurikuler tari mengembangkan kreativitas dan apresiasi seni siswa. Siswa akan belajar berbagai tarian tradisional dari berbagai daerah di Indonesia serta tarian modern yang sedang tren. Kegiatan ini melatih kelenturan, koordinasi gerak, dan ekspresi seni siswa.' 
  },
  { 
    id: 4, 
    name: 'Dance', 
    image: 'https://picsum.photos/seed/dance/400/300', 
    desc: 'Latihan koreografi dance modern dan hip-hop. Dance adalah ekstrakurikuler yang populer di kalangan siswa karena mengajarkan gerakan-gerakan modern yang energik dan kreatif. Siswa akan belajar berbagai genre dance seperti hip-hop, K-pop, modern dance, dan choreography. Kegiatan ini juga sering tampil dalam berbagai acara sekolah dan kompetisi dance.' 
  },
  { 
    id: 5, 
    name: 'PMR', 
    image: 'https://picsum.photos/seed/pmr/400/300', 
    desc: 'Palang Merah Remaja, pelatihan pertolongan pertama dan kesehatan. PMR membekali siswa dengan pengetahuan dan keterampilan dalam bidang kesehatan dan pertolongan pertama. Siswa akan belajar tentang P3K, penanganan korban kecelakaan, evakuasi bencana, dan berbagai keterampilan medis dasar. Kegiatan ini sangat bermanfaat untuk bekal hidup sehari-hari.' 
  },
  { 
    id: 6, 
    name: 'Ambalan', 
    image: 'https://picsum.photos/seed/ambalan/400/300', 
    desc: 'Kegiatan kepramukaan dan kemah bakti. Ambalan adalah ekstrakurikuler berbasis kepramukaan yang mengajarkan siswa tentang kemandirian, kepemimpinan, dan cinta alam. Siswa akan mengikuti berbagai kegiatan seperti kemah, hiking, pioneering, dan kegiatan sosial. Ekstrakurikuler ini membentuk karakter siswa menjadi lebih disiplin dan bertanggung jawab.' 
  },
  { 
    id: 7, 
    name: 'Basket', 
    image: 'https://picsum.photos/seed/basket/400/300', 
    desc: 'Latihan dan turnamen bola basket. Ekstrakurikuler basket mengembangkan kemampuan fisik, strategi, dan kerjasama tim siswa. Siswa akan belajar teknik dasar basket seperti dribbling, passing, shooting, dan defensive. Tim basket sekolah sering mengikuti turnamen antar sekolah dan telah meraih berbagai prestasi di tingkat kabupaten dan provinsi.' 
  },
  { 
    id: 8, 
    name: 'Voli', 
    image: 'https://picsum.photos/seed/voli/400/300', 
    desc: 'Latihan bola voli dan kejuaraan antar sekolah. Ekstrakurikuler voli melatih kelincahan, kekuatan, dan koordinasi tim. Siswa akan belajar teknik dasar voli seperti passing, set up, spike, dan block. Tim voli sekolah aktif mengikuti berbagai kompetisi dan turnamen, serta menjalin persahabatan dengan tim voli dari sekolah lain.' 
  },
  { 
    id: 9, 
    name: 'Futsal', 
    image: 'https://picsum.photos/seed/futsal/400/300', 
    desc: 'Latihan futsal dan kompetisi internal. Futsal adalah olahraga yang sangat populer di kalangan siswa. Ekstrakurikuler ini mengajarkan teknik dasar futsal seperti control bola, passing, shooting, dan strategi permainan. Siswa akan mengikuti kompetisi internal antar kelas serta turnamen futsal antar sekolah yang diadakan secara berkala.' 
  },
  { 
    id: 10, 
    name: 'Badminton', 
    image: 'https://picsum.photos/seed/badminton/400/300', 
    desc: 'Latihan bulu tangkis dan turnamen. Ekstrakurikuler badminton melatih ketangkasan, kecepatan reaksi, dan strategi permainan. Siswa akan belajar teknik dasar badminton seperti servis, pukulan forehand/backhand, smash, dan dropshot. Tim badminton sekolah telah berhasil meraih berbagai prestasi di tingkat kabupaten dan provinsi.' 
  },
];

const Ekstrakurikuler = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(ekstraData.length / itemsPerPage);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = ekstraData.slice(indexOfFirst, indexOfLast);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const openPopup = (item) => {
    console.log('Opening popup for:', item.name); // Debug
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
  };

  const closePopup = () => {
    console.log('Closing popup'); // Debug
    setSelectedItem(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="ekstra-page">
      {/* HERO */}
      <section className="hero-ekstra">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img src="https://picsum.photos/seed/ekstra-hero/600/400" alt="Ekstrakurikuler" className="hero-image" />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Ekstrakurikuler SMK PGRI 2 Sidoarjo</h1>
            <p className="hero-desc">
              Kami menyediakan berbagai kegiatan ekstrakurikuler untuk mengembangkan bakat, minat, dan karakter siswa. 
              Dari bidang olahraga, seni, kepramukaan, hingga kesehatan, semua tersedia untuk mendukung pendidikan holistik.
            </p>
            <p className="hero-desc">
              Bergabunglah dengan komunitas yang positif dan raih prestasi di luar akademik!
            </p>
          </div>
        </div>
      </section>

      {/* GRID EKSTRAKURIKULER */}
      <section className="ekstra-grid-section">
        <div className="container">
          <h2 className="ekstra-section-title">Daftar Ekstrakurikuler</h2>
          <p className="ekstra-section-desc">Pilih kegiatan yang sesuai dengan minatmu.</p>

          <div className="ekstra-grid">
            {currentItems.map((item) => (
              <div className="ekstra-card" key={item.id}>
                <div className="ekstra-image-wrapper">
                  <img src={item.image} alt={item.name} className="ekstra-image" />
                </div>
                <div className="ekstra-content">
                  <div className="ekstra-header">
                    <h3 className="ekstra-title">{item.name}</h3>
                    <Button 
                      type="button"
                      className="ekstra-btn-detail" 
                      variant="primary"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        openPopup(item);
                      }}
                    >
                      Selengkapnya →
                    </Button>
                  </div>
                  <p className="ekstra-desc">{item.desc.substring(0, 80)}...</p>
                </div>
              </div>
            ))}
          </div>

          {/* Paginasi */}
          {totalPages > 1 && (
            <div className="pagination">
              <Button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="pagination-btn" variant="outline">
                ‹
              </Button>
              {[...Array(totalPages)].map((_, i) => (
                <Button
                  key={i}
                  className={currentPage === i + 1 ? 'active' : ''}
                  onClick={() => goToPage(i + 1)}
                  variant="outline"
                >
                  {i + 1}
                </Button>
              ))}
              <Button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="pagination-btn" variant="outline">
                ›
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ===== POPUP / MODAL ===== */}
      {selectedItem && (
        <div className="modal-overlay" onClick={closePopup}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <Button type="button" className="modal-close" variant="secondary" onClick={closePopup}>✕</Button>
            <div className="modal-image-wrapper">
              <img src={selectedItem.image} alt={selectedItem.name} className="modal-image" />
            </div>
            <h3 className="modal-title">{selectedItem.name}</h3>
            <p className="modal-desc">{selectedItem.desc}</p>
            <Button type="button" className="modal-btn-close" variant="primary" onClick={closePopup}>Tutup</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ekstrakurikuler;