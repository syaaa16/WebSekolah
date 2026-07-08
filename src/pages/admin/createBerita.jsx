import React, { useState, useEffect } from 'react';
import Button from '../../component/button';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../other/DB/connectDB';

const FormBerita = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    judul: '',
    deskripsi: '',
    konten: '',
    kategori: '',
    gambar: null,
    gambarPreview: null,
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditMode);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // ===== CEK APAKAH EDIT MODE =====
  useEffect(() => {
    if (isEditMode) {
      const fetchBerita = async () => {
        try {
          const response = await api.get(`/berita/${id}`);
          const data = response.data;
          setFormData({
            judul: data.judul || '',
            deskripsi: data.deskripsi || '',
            konten: data.konten || '',
            kategori: data.kategori || '',
            gambar: null,
            gambarPreview: data.gambar || null,
          });
        } catch (error) {
          console.error('Error fetching berita:', error);
          setError('Gagal memuat data berita. Silakan coba lagi.');
        } finally {
          setFetchLoading(false);
        }
      };
      fetchBerita();
    }
  }, [id, isEditMode]);

  // ===== HANDLE INPUT CHANGE =====
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Hilangkan error saat user mengetik
    if (error) setError('');
  };

  // ===== HANDLE UPLOAD GAMBAR =====
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validasi ukuran (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran gambar maksimal 5MB');
        return;
      }
      // Validasi tipe
      if (!file.type.startsWith('image/')) {
        setError('File harus berupa gambar');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          gambar: file,
          gambarPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ===== HANDLE REMOVE GAMBAR =====
  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      gambar: null,
      gambarPreview: null,
    }));
  };

  // ===== HANDLE SUBMIT =====
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validasi
    if (!formData.judul.trim()) {
      setError('Judul berita wajib diisi');
      setLoading(false);
      return;
    }
    if (!formData.deskripsi.trim()) {
      setError('Deskripsi berita wajib diisi');
      setLoading(false);
      return;
    }
    if (!formData.kategori.trim()) {
      setError('Kategori berita wajib diisi');
      setLoading(false);
      return;
    }

    try {
      let response;

      if (isEditMode) {
        // ===== UPDATE BERITA =====
        const updateData = {};
        
        // Hanya kirim field yang diisi (partial update)
        if (formData.judul.trim()) updateData.judul = formData.judul;
        if (formData.deskripsi.trim()) updateData.deskripsi = formData.deskripsi;
        if (formData.konten.trim()) updateData.konten = formData.konten;
        if (formData.kategori.trim()) updateData.kategori = formData.kategori;
        
        // Jika ada gambar baru, upload
        if (formData.gambar) {
          const imageFormData = new FormData();
          imageFormData.append('gambar', formData.gambar);
          const imageResponse = await api.post(`/berita/${id}/upload`, imageFormData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
          updateData.gambar = imageResponse.data.gambar;
        }

        response = await api.put(`/berita/${id}`, updateData);
        setSuccess('✅ Berita berhasil diupdate!');
      } else {
        // ===== CREATE BERITA BARU =====
        const submitData = new FormData();
        submitData.append('judul', formData.judul);
        submitData.append('deskripsi', formData.deskripsi);
        submitData.append('konten', formData.konten);
        submitData.append('kategori', formData.kategori);
        if (formData.gambar) {
          submitData.append('gambar', formData.gambar);
        }

        response = await api.post('/berita', submitData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setSuccess('✅ Berita berhasil ditambahkan!');
      }

      // Reset form jika create, atau redirect setelah 2 detik
      if (!isEditMode) {
        setFormData({
          judul: '',
          deskripsi: '',
          konten: '',
          kategori: '',
          gambar: null,
          gambarPreview: null,
        });
        // Reset file input
        document.getElementById('imageInput').value = '';
      }

      // Redirect ke halaman admin berita setelah 2 detik
      setTimeout(() => {
        navigate('/admin/berita');
      }, 2000);

    } catch (error) {
      console.error('Error saving berita:', error);
      setError(error.response?.data?.message || 'Gagal menyimpan berita. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  // ===== HANDLE BATAL =====
  const handleCancel = () => {
    if (window.confirm('Yakin ingin membatalkan? Perubahan yang belum disimpan akan hilang.')) {
      navigate('/admin/berita');
    }
  };

  if (fetchLoading) {
    return (
      <div className="form-berita-page">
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
    <div className="form-berita-page">
      <div className="admin-container">
        
        {/* ===== HEADER ===== */}
        <div className="form-header">
          <h1>{isEditMode ? 'Update Berita' : 'Tambah Berita Baru'}</h1>
          <Button onClick={handleCancel} className="btn-batal" variant="secondary">
            ← Kembali
          </Button>
        </div>

        {/* ===== FORM ===== */}
        <form onSubmit={handleSubmit} className="form-berita">
          
          {/* Error & Success */}
          {error && (
            <div className="alert alert-error">
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          <div className="form-grid">
            {/* ===== KOLOM KIRI ===== */}
            <div className="form-left">
              {/* Upload Gambar */}
              <div className="form-group">
                <label className="form-label">📸 Gambar</label>
                <div className="image-upload-wrapper">
                  {formData.gambarPreview ? (
                    <div className="image-preview">
                      <img src={formData.gambarPreview} alt="Preview" />
                      <Button
                        type="button"
                        className="btn-remove-image"
                        onClick={handleRemoveImage}
                        title="Hapus gambar"
                        variant="secondary"
                      >
                        ✕
                      </Button>
                    </div>
                  ) : (
                    <div className="image-upload-placeholder">
                      <div className="upload-icon">🖼️</div>
                      <p>Klik untuk upload gambar</p>
                      <span className="upload-hint">JPG, PNG, WebP • Max 5MB</span>
                    </div>
                  )}
                  <input
                    type="file"
                    id="imageInput"
                    className="image-input"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </div>
              </div>
            </div>

            {/* ===== KOLOM KANAN ===== */}
            <div className="form-right">
              {/* Judul */}
              <div className="form-group">
                <label htmlFor="judul" className="form-label">
                  📌 Judul Berita <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="judul"
                  name="judul"
                  className="form-input"
                  placeholder="Masukkan judul berita"
                  value={formData.judul}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Kategori */}
              <div className="form-group">
                <label htmlFor="kategori" className="form-label">
                  🏷️ Kategori <span className="required">*</span>
                </label>
                <select
                  id="kategori"
                  name="kategori"
                  className="form-input form-select"
                  value={formData.kategori}
                  onChange={handleChange}
                  required
                >
                  <option value="">Pilih Kategori</option>
                  <option value="Prestasi">Prestasi</option>
                  <option value="Kunjungan Industri">Kunjungan Industri</option>
                  <option value="Keagamaan">Keagamaan</option>
                  <option value="PPDB">PPDB</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Seminar">Seminar</option>
                  <option value="Sosial">Sosial</option>
                  <option value="Olahraga">Olahraga</option>
                  <option value="Seni">Seni</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              {/* Deskripsi */}
              <div className="form-group">
                <label htmlFor="deskripsi" className="form-label">
                  📝 Deskripsi <span className="required">*</span>
                </label>
                <textarea
                  id="deskripsi"
                  name="deskripsi"
                  className="form-input form-textarea"
                  placeholder="Masukkan deskripsi singkat berita (maksimal 200 karakter)"
                  rows="3"
                  value={formData.deskripsi}
                  onChange={handleChange}
                  maxLength="200"
                  required
                />
                <span className="char-count">
                  {formData.deskripsi.length}/200
                </span>
              </div>

              {/* Konten Lengkap */}
              <div className="form-group">
                <label htmlFor="konten" className="form-label">
                  📄 Konten Lengkap
                </label>
                <textarea
                  id="konten"
                  name="konten"
                  className="form-input form-textarea"
                  placeholder="Masukkan konten lengkap berita (paragraf panjang)"
                  rows="6"
                  value={formData.konten}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* ===== TOMBOL SUBMIT ===== */}
          <div className="form-actions">
            <Button
              type="button"
              onClick={handleCancel}
              className="btn-cancel"
              disabled={loading}
              variant="secondary"
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="btn-submit"
              disabled={loading}
              variant="primary"
            >
              {loading ? (
                <>
                  <span className="spinner-small"></span>
                  {isEditMode ? 'Mengupdate...' : 'Menyimpan...'}
                </>
              ) : (
                isEditMode ? '💾 Update Berita' : '📤 Simpan Berita'
              )}
            </Button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default FormBerita;