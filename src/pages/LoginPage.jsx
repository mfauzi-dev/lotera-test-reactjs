import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('https://asia-southeast2-iotera-vending.cloudfunctions.net/login', {
        username,
        password
      });

      // Simpan data transaksi dari login ke session agar bisa dibaca di Dashboard
      sessionStorage.setItem('transactions', JSON.stringify(response.data.data || []));
      sessionStorage.setItem('isAuth', 'true');
      
      navigate('/dashboard');
    } catch (error) {
      alert("Login Gagal! Username atau Password salah.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow border-0 p-4" style={{ width: '400px' }}>
        <div className="text-center mb-4">
          <p className="text-muted">Silahkan masuk ke akun Anda</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="user"
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="password"
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
            {loading ? 'Memproses...' : 'Login Sekarang'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;