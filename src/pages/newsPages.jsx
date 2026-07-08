import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';
import api from '../other/DB/connectDB';

const Berita = () => {
  const [berita, setBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ===== FETCH DATA DARI BACKEND =====
  useEffect(() => {
    const fetchBerita = async () => {
      try {
        setLoading(true);
        const response = await api.get('/berita'); // Sesuaikan endpoint
        setBerita(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching berita:', err);
        setError('Gagal memuat berita. Silakan coba lagi.');
        // Data dummy untuk fallback (bisa dihapus setelah backend siap)
        setBerita(dummyBerita);
      } finally {
        setLoading(false);
      }
    };

    fetchBerita();
  }, []);

  // ===== DATA DUMMY (fallback jika backend belum siap) =====
  const dummyBerita = [
    {
      id: 1,
      judul: 'SMK PGRI 2 Sidoarjo Raih Juara 1 Pencak Silat Tingkat Provinsi',
      deskripsi: 'Siswa SMK PGRI 2 Sidoarjo berhasil meraih juara 1 dalam kejuaraan Pencak Silat antar pelajar se-Jawa Timur. Prestasi ini menjadi kebanggaan sekolah.',
      gambar: 'https://picsum.photos/seed/berita1/800/500',
      kategori: 'Prestasi',
      tanggal: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 jam lalu
      slug: 'juara-1-pencak-silat',
    },
    {
      id: 2,
      judul: 'Kunjungan Industri Siswa TJAT ke PT Telkom',
      deskripsi: 'Siswa jurusan Teknik Jaringan Akses Telekomunikasi melaksanakan kunjungan industri ke PT Telkom untuk belajar langsung tentang infrastruktur jaringan.',
      gambar: 'https://picsum.photos/seed/berita2/400/250',
      kategori: 'Kunjungan Industri',
      tanggal: new Date(Date.now() - 5 * 60 * 60 * 1000),
      slug: 'kunjungan-industri-tjat',
    },
    {
      id: 3,
      judul: 'Pelaksanaan Sholat Dhuha Bersama di SMK PGRI 2',
      deskripsi: 'Kegiatan sholat dhuha berjamaah rutin dilaksanakan setiap pagi sebelum KBM dimulai. Siswa diajarkan untuk memulai hari dengan ibadah.',
      gambar: 'https://picsum.photos/seed/berita3/400/250',
      kategori: 'Keagamaan',
      tanggal: new Date(Date.now() - 8 * 60 * 60 * 1000),
      slug: 'sholat-dhuha-bersama',
    },
    {
      id: 4,
      judul: 'Pendaftaran PPDB 2025/2026 Telah Dibuka',
      deskripsi: 'SMK PGRI 2 Sidoarjo membuka pendaftaran peserta didik baru untuk tahun ajaran 2025/2026. Kuota terbatas, segera daftarkan diri Anda!',
      gambar: 'https://picsum.photos/seed/berita4/400/250',
      kategori: 'PPDB',
      tanggal: new Date(Date.now() - 12 * 60 * 60 * 1000),
      slug: 'ppdb-2025-dibuka',
    },
    {
      id: 5,
      judul: 'Workshop Desain Grafis untuk Siswa DKV',
      deskripsi: 'Jurusan Desain Komunikasi Visual mengadakan workshop desain grafis bersama praktisi industri untuk meningkatkan skill siswa.',
      gambar: 'https://picsum.photos/seed/berita5/400/250',
      kategori: 'Workshop',
      tanggal: new Date(Date.now() - 24 * 60 * 60 * 1000),
      slug: 'workshop-desain-grafis',
    },
  ];

  // Gunakan data dari backend jika ada, jika tidak pakai dummy
  const beritaData = berita.length > 0 ? berita : dummyBerita;

  // Pisahkan berita terbaru (index 0) dan sisanya
  const beritaTerbaru = beritaData[0] || null;
  const beritaLainnya = beritaData.slice(1, 5); // Ambil 4 berita lainnya

  // Format waktu
  const formatWaktu = (tanggal) => {
    if (!tanggal) return '';
    try {
      const date = typeof tanggal === 'string' ? new Date(tanggal) : tanggal;
      return formatDistanceToNow(date, { addSuffix: true, locale: id });
    } catch {
      return 'Baru saja';
    }
  };

  return (
    <div className="berita-page">
      
      {/* ============================================ */}
      {/* SECTION 1: HERO (GAMBAR KIRI - TEKS KANAN) */}
      {/* ============================================ */}
      <section className="hero-berita">
        <div className="hero-grid">
          <div className="hero-image-wrapper">
            <img 
              src="https://picsum.photos/seed/berita-hero/600/400" 
              alt="Berita SMK PGRI 2 Sidoarjo"
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">Berita & Informasi Terkini</h1>
            <p className="hero-desc">
              Dapatkan informasi terbaru seputar kegiatan, prestasi, dan 
              pengumuman penting dari SMK PGRI 2 Sidoarjo.
            </p>
            <p className="hero-desc">
              Kami selalu update dengan berita-berita terkini untuk mendukung 
              komunikasi yang transparan dengan seluruh warga sekolah.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: DAFTAR BERITA */}
      {/* ============================================ */}
      <section className="berita-list-section">
        <div className="container">
          <h2 className="berita-section-title">Berita Terkini</h2>

          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Memuat berita...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <p>{error}</p>
            </div>
          ) : (
            <div className="berita-container">
              {/* ===== BERITA TERBARU (BESAR) ===== */}
              {beritaTerbaru && (
                <div className="berita-utama">
                  <div className="berita-utama-image">
                    <img 
                      src={beritaTerbaru.gambar || 'https://picsum.photos/seed/default/800/500'} 
                      alt={beritaTerbaru.judul}
                    />
                    <span className="berita-kategori">{beritaTerbaru.kategori || 'Berita'}</span>
                  </div>
                  <div className="berita-utama-content">
                    <h3 className="berita-utama-judul">{beritaTerbaru.judul}</h3>
                    <p className="berita-utama-deskripsi">{beritaTerbaru.deskripsi}</p>
                    <div className="berita-meta">
                      <span className="berita-waktu">🕐 {formatWaktu(beritaTerbaru.tanggal)}</span>
                    </div>
                    <a href={`/berita/${beritaTerbaru.slug || beritaTerbaru.id}`} className="btn-baca">
                      Baca Selengkapnya →
                    </a>
                  </div>
                </div>
              )}

              {/* ===== 4 BERITA LAINNYA (GRID 2x2) ===== */}
              <div className="berita-grid">
                {beritaLainnya.map((item) => (
                  <div className="berita-card" key={item.id}>
                    <div className="berita-card-image">
                      <img 
                        src={item.gambar || 'https://picsum.photos/seed/default/400/250'} 
                        alt={item.judul}
                      />
                      <span className="berita-kategori-small">{item.kategori || 'Berita'}</span>
                    </div>
                    <div className="berita-card-content">
                      <h4 className="berita-card-judul">{item.judul}</h4>
                      <p className="berita-card-deskripsi">{item.deskripsi}</p>
                      <div className="berita-meta">
                        <span className="berita-waktu">🕐 {formatWaktu(item.tanggal)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default Berita;