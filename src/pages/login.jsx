import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogIn, 
  User, 
  Lock, 
  AlertCircle,
  School,
  Eye,
  EyeOff,
  CheckCircle
} from 'lucide-react';
import Button from '../component/button';
import Input from '../component/input';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validUser = {
    username: 'admin',
    password: 'admin123',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (username === validUser.username && password === validUser.password) {
        localStorage.setItem('token', 'dummy-token-12345');
        localStorage.setItem('user', JSON.stringify({ username: username, role: 'admin' }));
        navigate('/admin/berita');
      } else {
        setError('Username atau password salah!');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        
        {/* ===== LEFT SIDE - BRANDING ===== */}
        <div className="login-left">
          <div className="login-brand">
            <div className="brand-logo-wrapper">
              <School size={52} className="brand-logo" />
            </div>
            <h1 className="brand-title">SMK PGRI 2</h1>
            <p className="brand-subtitle">Sidoarjo</p>
            <div className="brand-divider"></div>
            <p className="brand-desc">
              Sistem Manajemen Admin
            </p>
            <div className="brand-features">
              <div className="brand-feature">
                <CheckCircle size={16} />
                <span>Kelola Berita</span>
              </div>
              <div className="brand-feature">
                <CheckCircle size={16} />
                <span>Dashboard Admin</span>
              </div>
              <div className="brand-feature">
                <CheckCircle size={16} />
                <span>Manajemen Konten</span>
              </div>
            </div>
          </div>
        </div>

        {/* ===== RIGHT SIDE - FORM ===== */}
        <div className="login-right">
          <div className="login-form-wrapper">
            <div className="login-header">
              <div className="login-header-icon">
                <LogIn size={24} />
              </div>
              <h2 className="login-title">Selamat Datang</h2>
              <p className="login-subtitle">
                Silakan login untuk mengakses dashboard admin
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {error && (
                <div className="login-error">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <div className="form-input-wrapper">
                  <User size={18} className="input-icon" />
                  <Input
                    type="text"
                    id="username"
                    className="form-input"
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="form-input-wrapper">
                  <Lock size={18} className="input-icon" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    className="form-input"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </Button>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-login"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Memproses...
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    Masuk
                  </>
                )}
              </button>

              <div className="login-info">
                <p>Username: <strong>admin</strong></p>
                <p>Password: <strong>admin123</strong></p>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;