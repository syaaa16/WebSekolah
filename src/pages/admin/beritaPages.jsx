import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import api from '../../other/DB/connectDB';

const AdminBerita = () => {
  const navigate = useNavigate();
  const [berita, setBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // ===== FETCH DATA BERITA =====
  useEffect(() => {
    const fetchBerita = async () => {
      try {
        setLoading(true);
        const response = await api.get('/berita');
        setBerita(response.data);
      } catch (error) {
        console.error('Error fetching berita:', error);
        // Data dummy untuk fallback
        setBerita(dummyBerita);
      } finally {
        setLoading(false);
      }
    };
    fetchBerita();
  }, []);

  // ===== DATA DUMMY (fallback) =====
  const dummyBerita = [
    {
      id: 1,
      judul: 'SMK PGRI 2 Sidoarjo Raih Juara 1 Pencak Silat',
      gambar: 'https://picsum.photos/seed/berita1/400/300',
      kategori: 'Prestasi',
      tanggal: new Date(Date.now() - 2 * 60 * 60 * 1000),
      slug: 'juara-1-pencak-silat',
    },
    {
      id: 2,
      judul: 'Kunjungan Industri Siswa TJAT ke PT Telkom',
      gambar: 'https://picsum.photos/seed/berita2/400/300',
      kategori: 'Kunjungan Industri',
      tanggal: new Date(Date.now() - 5 * 60 * 60 * 1000),
      slug: 'kunjungan-industri-tjat',
    },
    {
      id: 3,
      judul: 'Pelaksanaan Sholat Dhuha Bersama di SMK PGRI 2',
      gambar: 'https://picsum.photos/seed/berita3/400/300',
      kategori: 'Keagamaan',
      tanggal: new Date(Date.now() - 8 * 60 * 60 * 1000),
      slug: 'sholat-dhuha-bersama',
    },
    {
      id: 4,
      judul: 'Pendaftaran PPDB 2025/2026 Telah Dibuka',
      gambar: 'https://picsum.photos/seed/berita4/400/300',
      kategori: 'PPDB',
      tanggal: new Date(Date.now() - 12 * 60 * 60 * 1000),
      slug: 'ppdb-2025-dibuka',
    },
    {
      id: 5,
      judul: 'Workshop Desain Grafis untuk Siswa DKV',
      gambar: 'https://picsum.photos/seed/berita5/400/300',
      kategori: 'Workshop',
      tanggal: new Date(Date.now() - 24 * 60 * 60 * 1000),
      slug: 'workshop-desain-grafis',
    },
    {
      id: 6,
      judul: 'Siswa RPL Juara Lomba Coding Nasional',
      gambar: 'https://picsum.photos/seed/berita6/400/300',
      kategori: 'Prestasi',
      tanggal: new Date(Date.now() - 30 * 60 * 60 * 1000),
      slug: 'juara-coding-nasional',
    },
    {
      id: 7,
      judul: 'Kegiatan Bakti Sosial SMK PGRI 2 Sidoarjo',
      gambar: 'https://picsum.photos/seed/berita7/400/300',
      kategori: 'Sosial',
      tanggal: new Date(Date.now() - 48 * 60 * 60 * 1000),
      slug: 'bakti-sosial',
    },
    {
      id: 8,
      judul: 'Seminar Karir bersama Praktisi Industri',
      gambar: 'https://picsum.photos/seed/berita8/400/300',
      kategori: 'Seminar',
      tanggal: new Date(Date.now() - 72 * 60 * 60 * 1000),
      slug: 'seminar-karir',
    },
  ];

  // ===== FORMAT TANGGAL =====
  const formatTanggal = (tanggal) => {
    if (!tanggal) return '';
    try {
      const date = typeof tanggal === 'string' ? new Date(tanggal) : tanggal;
      return format(date, 'dd MMM yyyy', { locale: id });
    } catch {
      return 'Tanggal tidak tersedia';
    }
  };

  // ===== HANDLE HAPUS =====
  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus berita ini?')) {
      try {
        await api.delete(`/berita/${id}`);
        setBerita(berita.filter((item) => item.id !== id));
      } catch (error) {
        console.error('Error deleting berita:', error);
        alert('Gagal menghapus berita. Silakan coba lagi.');
      }
    }
  };

  // ===== FILTER BERITA (Search) =====
  const filteredBerita = berita.filter((item) =>
    item.judul.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="admin-berita-page">
        <div className="admin-container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Memuat data berita...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-berita-page">
      <div className="admin-container">
        
        {/* ===== HEADER ===== */}
        <div className="admin-header">
          <div className="header-left">
            <h1>Kelola Berita</h1>
            <span className="total-berita">{filteredBerita.length} Berita</span>
          </div>
          <div className="header-right">
            <div className="search-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="🔍 Cari berita..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link to="/admin/berita/tambah" className="btn-tambah">
              + Tambah Berita
            </Link>
          </div>
        </div>

        {/* ===== GRID BERITA ===== */}
        {filteredBerita.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>Belum Ada Berita</h3>
            <p>Silakan tambahkan berita baru dengan mengklik tombol "Tambah Berita"</p>
          </div>
        ) : (
          <div className="berita-grid">
            {filteredBerita.map((item) => (
              <div className="berita-card" key={item.id}>
                {/* Gambar */}
                <div className="card-image-wrapper">
                  <img 
                    src={item.gambar || 'https://picsum.photos/seed/default/400/300'} 
                    alt={item.judul}
                    className="card-image"
                  />
                  <span className="card-kategori">{item.kategori || 'Berita'}</span>
                </div>

                {/* Konten */}
                <div className="card-content">
                  <h3 className="card-judul">{item.judul}</h3>
                  <p className="card-tanggal">📅 {formatTanggal(item.tanggal)}</p>
                </div>

                {/* Tombol Aksi */}
                <div className="card-actions">
                  <Link 
                    to={`/berita/${item.slug || item.id}`} 
                    target="_blank"
                    className="btn-action btn-view"
                    title="Lihat Detail"
                  >
                    👁️ Detail
                  </Link>
                  <Link 
                    to={`/admin/berita/edit/${item.id}`}
                    className="btn-action btn-edit"
                    title="Update Berita"
                  >
                    ✏️ Update
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminBerita;