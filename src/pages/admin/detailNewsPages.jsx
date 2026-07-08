import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import api from '../../other/DB/connectDB';

const DetailBerita = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [berita, setBerita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ===== DATA DUMMY (fallback) =====
  const dummyBerita = [
    {
      id: 1,
      judul: 'Astronomers Discover New Exoplanet in Habitable Zone',
      deskripsi: 'Scientists have discovered a new exoplanet located in the habitable zone of its star. This finding opens up new possibilities for the search for extraterrestrial life.',
      konten: 'Para astronom dari berbagai negara berhasil menemukan sebuah exoplanet baru yang terletak di zona layak huni bintang induknya. Penemuan ini menjadi terobosan besar dalam pencarian kehidupan di luar Bumi.\n\nExoplanet yang diberi nama Kepler-452b ini memiliki ukuran yang mirip dengan Bumi dan berada pada jarak yang tepat dari bintangnya sehingga memungkinkan adanya air dalam bentuk cair.\n\n"Penemuan ini sangat menggembirakan karena menunjukkan bahwa planet-planet mirip Bumi mungkin lebih umum daripada yang kita perkirakan," ujar Dr. Mary Frost, salah satu peneliti utama.\n\nTim peneliti kini akan melakukan studi lebih lanjut untuk menganalisis atmosfer dan potensi kehidupan di planet tersebut.',
      gambar: 'https://picsum.photos/seed/exoplanet/800/500',
      kategori: 'Science',
      tanggal: new Date(Date.now() - 5 * 60 * 60 * 1000),
      slug: 'astronomers-discover-new-exoplanet',
    },
    {
      id: 2,
      judul: 'Scientists Develop New Method of Storing Renewable Energy',
      deskripsi: 'A breakthrough in renewable energy storage could revolutionize the way we use solar and wind power.',
      konten: 'Para ilmuwan dari Universitas Teknologi Surabaya berhasil mengembangkan metode baru untuk menyimpan energi terbarukan. Metode ini menggunakan teknologi baterai berbasis natrium yang lebih murah dan ramah lingkungan.\n\n"Teknologi ini mampu menyimpan energi hingga 40% lebih efisien dibandingkan baterai lithium-ion konvensional," ujar Dr. Deyan Suprayogi, kepala tim peneliti.\n\nTemuan ini diharapkan dapat mengatasi masalah intermittensi energi surya dan angin, sehingga energi terbarukan dapat menjadi sumber energi utama di masa depan.',
      gambar: 'https://picsum.photos/seed/energy/800/500',
      kategori: 'Economy',
      tanggal: new Date(Date.now() - 8 * 60 * 60 * 1000),
      slug: 'new-method-storing-renewable-energy',
    },
    {
      id: 3,
      judul: 'New Vaccine Against Rare Disease Successfully Tested',
      deskripsi: 'A new vaccine developed by Indonesian researchers has shown promising results in clinical trials.',
      konten: 'Vaksin baru untuk penyakit langka yang dikembangkan oleh peneliti Indonesia telah berhasil melewati uji klinis tahap awal. Vaksin ini diklaim efektif melindungi pasien dari infeksi penyakit yang sebelumnya sulit diobati.\n\n"Hasil uji klinis menunjukkan tingkat efektivitas mencapai 95% pada pasien yang divaksinasi," ujar Dr. Adam Strong, peneliti utama.\n\nTim peneliti kini bersiap untuk melakukan uji klinis tahap lanjut dan berharap vaksin ini dapat segera diproduksi massal.',
      gambar: 'https://picsum.photos/seed/vaccine/800/500',
      kategori: 'Health',
      tanggal: new Date(Date.now() - 12 * 60 * 60 * 1000),
      slug: 'new-vaccine-rare-disease',
    },
    {
      id: 4,
      judul: 'SMK PGRI 2 Sidoarjo Raih Juara 1 Pencak Silat',
      deskripsi: 'Siswa SMK PGRI 2 Sidoarjo berhasil meraih juara 1 dalam kejuaraan Pencak Silat antar pelajar se-Jawa Timur.',
      konten: 'Kejuaraan Pencak Silat antar pelajar se-Jawa Timur diselenggarakan di GOR Sidoarjo pada tanggal 5-6 Juli 2026. Siswa SMK PGRI 2 Sidoarjo, Ahmad Fauzi (kelas XI) berhasil meraih juara 1 setelah mengalahkan lawan-lawannya di babak final.\n\n"Alhamdulillah, saya sangat bersyukur bisa meraih juara 1. Ini tidak lepas dari dukungan sekolah, guru, dan teman-teman yang selalu memberikan semangat," ujar Ahmad Fauzi.\n\nKepala SMK PGRI 2 Sidoarjo, Bapak Abror S. Hum M.Pd, juga mengapresiasi prestasi yang diraih oleh siswa. "Kami sangat bangga dengan prestasi yang diraih. Ini membuktikan bahwa siswa SMK PGRI 2 Sidoarjo memiliki bakat dan kemampuan yang luar biasa," ungkapnya.\n\nDengan prestasi ini, diharapkan dapat memotivasi siswa lain untuk terus berprestasi dan mengharumkan nama sekolah.',
      gambar: 'https://picsum.photos/seed/pencak-silat/800/500',
      kategori: 'Prestasi',
      tanggal: new Date(Date.now() - 2 * 60 * 60 * 1000),
      slug: 'juara-1-pencak-silat',
    },
    {
      id: 5,
      judul: 'Kunjungan Industri Siswa TJAT ke PT Telkom',
      deskripsi: 'Siswa jurusan Teknik Jaringan Akses Telekomunikasi melaksanakan kunjungan industri ke PT Telkom untuk belajar langsung tentang infrastruktur jaringan.',
      konten: 'Sebanyak 45 siswa jurusan TJAT SMK PGRI 2 Sidoarjo melaksanakan kunjungan industri ke PT Telkom Indonesia pada tanggal 3 Juli 2026. Kegiatan ini bertujuan untuk memberikan pengalaman langsung kepada siswa tentang dunia kerja di bidang telekomunikasi.\n\nPara siswa diajak untuk melihat langsung infrastruktur jaringan, ruang kontrol, dan sistem komunikasi yang digunakan oleh PT Telkom. Mereka juga mendapatkan penjelasan dari para ahli tentang perkembangan teknologi terkini di bidang telekomunikasi.\n\n"Dengan adanya kunjungan ini, siswa dapat melihat secara langsung bagaimana teori yang mereka pelajari di sekolah diterapkan di dunia industri," ujar Bapak Eko Prasetyo, guru pendamping.\n\nKegiatan ini diharapkan dapat membekali siswa dengan pengetahuan dan pengalaman yang berguna untuk karir mereka di masa depan.',
      gambar: 'https://picsum.photos/seed/telkom/800/500',
      kategori: 'Kunjungan Industri',
      tanggal: new Date(Date.now() - 5 * 60 * 60 * 1000),
      slug: 'kunjungan-industri-tjat',
    },
    {
      id: 6,
      judul: 'Pelaksanaan Sholat Dhuha Bersama di SMK PGRI 2',
      deskripsi: 'Kegiatan sholat dhuha berjamaah rutin dilaksanakan setiap pagi sebelum KBM dimulai. Siswa diajarkan untuk memulai hari dengan ibadah.',
      konten: 'Setiap pagi, siswa dan guru SMK PGRI 2 Sidoarjo melaksanakan sholat dhuha berjamaah di mushola sekolah. Kegiatan ini sudah menjadi rutinitas yang dilakukan sebelum memulai kegiatan belajar mengajar.\n\n"Sholat dhuha kami laksanakan setiap hari mulai pukul 06.45 WIB. Setelah itu, dilanjutkan dengan pembacaan doa dan motivasi singkat sebelum masuk kelas," ujar Ustadz Suprayogi, guru Agama.\n\nKegiatan ini bertujuan untuk membentuk karakter religius siswa, mengajarkan kedisiplinan, dan meningkatkan ketakwaan kepada Allah SWT. "Kami berharap kegiatan ini dapat membentuk siswa yang tidak hanya cerdas secara akademik, tetapi juga memiliki iman yang kuat," tambahnya.',
      gambar: 'https://picsum.photos/seed/dhuha/800/500',
      kategori: 'Keagamaan',
      tanggal: new Date(Date.now() - 8 * 60 * 60 * 1000),
      slug: 'sholat-dhuha-bersama',
    },
  ];

  // ===== FETCH DATA DARI BACKEND =====
  useEffect(() => {
    const fetchDetailBerita = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/berita/${slug}`);
        setBerita(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching detail berita:', error);
        const found = dummyBerita.find((item) => item.slug === slug);
        if (found) {
          setBerita(found);
          setError(null);
        } else {
          setError('Berita tidak ditemukan');
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchDetailBerita();
    }
  }, [slug]);

  // ===== FORMAT TANGGAL =====
  const formatTanggal = (tanggal) => {
    if (!tanggal) return '';
    try {
      const date = typeof tanggal === 'string' ? new Date(tanggal) : tanggal;
      return format(date, 'EEEE, d MMMM yyyy • HH:mm', { locale: id });
    } catch {
      return 'Tanggal tidak tersedia';
    }
  };

  // ===== HANDLE BACK =====
  const handleBack = () => {
    navigate('/berita');
  };

  if (loading) {
    return (
      <div className="detail-berita-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Memuat berita...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !berita) {
    return (
      <div className="detail-berita-page">
        <div className="container">
          <div className="error-state">
            <div className="error-icon">📭</div>
            <h2>{error || 'Berita tidak ditemukan'}</h2>
            <p>Maaf, berita yang Anda cari tidak tersedia.</p>
            <Button onClick={handleBack} className="btn-back" variant="outline">
              ← Kembali ke Daftar Berita
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-berita-page">
      <div className="container">
        
        {/* ===== TOMBOL KEMBALI ===== */}
        <Button onClick={handleBack} className="btn-back-top" variant="outline">
          ← Kembali ke Berita
        </Button>

        {/* ===== GAMBAR ===== */}
        <div className="detail-image-wrapper">
          <img 
            src={berita.gambar || 'https://picsum.photos/seed/default/800/500'} 
            alt={berita.judul}
            className="detail-image"
          />
        </div>

        {/* ===== JUDUL ===== */}
        <h1 className="detail-judul">{berita.judul}</h1>

        {/* ===== META (Kategori & Tanggal) ===== */}
        <div className="detail-meta">
          {berita.kategori && (
            <span className="detail-kategori">{berita.kategori}</span>
          )}
          <span className="detail-tanggal">📅 {formatTanggal(berita.tanggal)}</span>
        </div>

        {/* ===== DESKRIPSI ===== */}
        <div className="detail-deskripsi-wrapper">
          <p className="detail-deskripsi">{berita.deskripsi}</p>
        </div>

        {/* ===== KONTEN LENGKAP ===== */}
        {berita.konten && (
          <div className="detail-konten">
            {berita.konten.split('\n\n').map((paragraf, index) => (
              <p key={index}>{paragraf}</p>
            ))}
          </div>
        )}

        {/* ===== TOMBOL KEMBALI ===== */}
        <div className="detail-actions">
          <Button onClick={handleBack} className="btn-back-bottom" variant="outline">
            ← Kembali ke Daftar Berita
          </Button>
        </div>

      </div>
    </div>
  );
};

export default DetailBerita;