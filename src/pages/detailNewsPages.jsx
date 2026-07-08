import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import Button from '../component/button';
import api from '../other/DB/connectDB';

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
      judul: 'Astronomers discover new exoplanet in habitable zone',
      deskripsi: 'Scientists have discovered a new exoplanet located in the habitable zone of its star. This finding opens up new possibilities for the search for extraterrestrial life.',
      konten: 'Para astronom dari berbagai negara berhasil menemukan sebuah exoplanet baru yang terletak di zona layak huni bintang induknya. Penemuan ini menjadi terobosan besar dalam pencarian kehidupan di luar Bumi.\n\nExoplanet yang diberi nama Kepler-452b ini memiliki ukuran yang mirip dengan Bumi dan berada pada jarak yang tepat dari bintangnya sehingga memungkinkan adanya air dalam bentuk cair.\n\n"Penemuan ini sangat menggembirakan karena menunjukkan bahwa planet-planet mirip Bumi mungkin lebih umum daripada yang kita perkirakan," ujar Dr. Mary Frost, salah satu peneliti utama.\n\nTim peneliti kini akan melakukan studi lebih lanjut untuk menganalisis atmosfer dan potensi kehidupan di planet tersebut.',
      gambar: 'https://picsum.photos/seed/exoplanet/800/500',
      kategori: 'Science',
      tanggal: new Date(Date.now() - 5 * 60 * 60 * 1000),
      slug: 'astronomers-discover-new-exoplanet',
    },
    {
      id: 2,
      judul: 'Scientists have developed a new method of storing renewable energy',
      deskripsi: 'A breakthrough in renewable energy storage could revolutionize the way we use solar and wind power.',
      konten: 'Para ilmuwan dari Universitas Teknologi Surabaya berhasil mengembangkan metode baru untuk menyimpan energi terbarukan. Metode ini menggunakan teknologi baterai berbasis natrium yang lebih murah dan ramah lingkungan.\n\n"Teknologi ini mampu menyimpan energi hingga 40% lebih efisien dibandingkan baterai lithium-ion konvensional," ujar Dr. Deyan Suprayogi, kepala tim peneliti.\n\nTemuan ini diharapkan dapat mengatasi masalah intermittensi energi surya dan angin, sehingga energi terbarukan dapat menjadi sumber energi utama di masa depan.',
      gambar: 'https://picsum.photos/seed/energy/800/500',
      kategori: 'Economy',
      tanggal: new Date(Date.now() - 8 * 60 * 60 * 1000),
      slug: 'new-method-storing-renewable-energy',
    },
    {
      id: 3,
      judul: 'New vaccine against a rare disease has been successfully tested',
      deskripsi: 'A new vaccine developed by Indonesian researchers has shown promising results in clinical trials.',
      konten: 'Vaksin baru untuk penyakit langka yang dikembangkan oleh peneliti Indonesia telah berhasil melewati uji klinis tahap awal. Vaksin ini diklaim efektif melindungi pasien dari infeksi penyakit yang sebelumnya sulit diobati.\n\n"Hasil uji klinis menunjukkan tingkat efektivitas mencapai 95% pada pasien yang divaksinasi," ujar Dr. Adam Strong, peneliti utama.\n\nTim peneliti kini bersiap untuk melakukan uji klinis tahap lanjut dan berharap vaksin ini dapat segera diproduksi massal.',
      gambar: 'https://picsum.photos/seed/vaccine/800/500',
      kategori: 'Health',
      tanggal: new Date(Date.now() - 12 * 60 * 60 * 1000),
      slug: 'new-vaccine-rare-disease',
    },
    {
      id: 4,
      judul: 'Will he retire? One more loss and Fury is finished!',
      deskripsi: 'The Usyk vs. Fury fight is on the horizon, but will it be the last for the Gypsy King?',
      konten: 'Pertarungan antara Oleksandr Usyk dan Tyson Fury semakin dekat. Namun, pertanyaan besar muncul: apakah ini akan menjadi pertarungan terakhir bagi sang Gypsy King?\n\nTyson Fury, yang baru-baru ini nyaris lolos dari kekalahan di pertarungan terakhirnya, kini menghadapi tantangan terberat dalam karirnya. "Saya belum siap pensiun. Saya masih memiliki banyak hal yang ingin saya buktikan," ujar Fury dalam konferensi pers.\n\nPengamat olahraga memprediksi bahwa jika Fury kalah melawan Usyk, ia mungkin akan memutuskan untuk pensiun. Namun, jika ia menang, ia akan kembali menjadi raja kelas berat.',
      gambar: 'https://picsum.photos/seed/boxing/800/500',
      kategori: 'Sport',
      tanggal: new Date(Date.now() - 18 * 60 * 60 * 1000),
      slug: 'fury-vs-usyk-last-fight',
    },
    {
      id: 5,
      judul: 'New breakthrough in quantum computing technology',
      deskripsi: 'Researchers have achieved a major milestone in quantum computing, paving the way for more powerful computers.',
      konten: 'Tim peneliti dari berbagai universitas di Indonesia berhasil mencapai terobosan baru dalam teknologi komputasi kuantum. Mereka berhasil menciptakan prosesor kuantum yang stabil pada suhu ruangan.\n\n"Penemuan ini merupakan langkah besar menuju komputasi kuantum yang dapat diakses oleh semua orang," ujar Dr. Maya Anggraini.\n\nDengan prosesor ini, komputer kuantum dapat digunakan untuk berbagai aplikasi, mulai dari simulasi molekul hingga optimasi logistik.',
      gambar: 'https://picsum.photos/seed/quantum/800/500',
      kategori: 'Technology',
      tanggal: new Date(Date.now() - 24 * 60 * 60 * 1000),
      slug: 'quantum-computing-breakthrough',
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
      } catch (err) {
        console.error('Error fetching detail berita:', err);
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
            <h2>⚠️ {error || 'Berita tidak ditemukan'}</h2>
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
          ← Kembali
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

        {/* ===== TANGGAL ===== */}
        <div className="detail-date">
          📅 {formatTanggal(berita.tanggal)}
        </div>

        {/* ===== KATEGORI (Badge) ===== */}
        {berita.kategori && (
          <div className="detail-kategori-badge">
            <span className="kategori-label">{berita.kategori}</span>
          </div>
        )}

        {/* ===== DESKRIPSI / KONTEN ===== */}
        <div className="detail-content">
          {/* Deskripsi singkat */}
          <p className="detail-deskripsi">{berita.deskripsi}</p>
          
          {/* Konten lengkap (paragraf) */}
          {berita.konten && (
            <div className="detail-konten">
              {berita.konten.split('\n\n').map((paragraf, index) => (
                <p key={index}>{paragraf}</p>
              ))}
            </div>
          )}
        </div>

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