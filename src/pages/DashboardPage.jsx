import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DashboardPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = sessionStorage.getItem('isAuth');
    if (!auth) return navigate('/login');

    const rawData = sessionStorage.getItem('transactions');
    if (rawData) {
      const parsedData = JSON.parse(rawData);
      setTransactions(Object.values(parsedData));
    }

    fetchLogs();
  }, [navigate]);

  const fetchLogs = async () => {
    setLoadingLogs(true);
    try {
      const response = await axios.post('https://api-serverless.iotera.io/1000000021/data', {});
      const logData = Array.isArray(response.data) ? response.data : Object.values(response.data);
      setLogs(logData || []);
    } catch (error) {
      console.error("Gagal ambil log", error);
    } finally {
      setLoadingLogs(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-dark px-4 shadow">
        <span className="navbar-brand fw-bold">Admin Dashboard</span>
        <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Keluar</button>
      </nav>

      <div className="container mt-4">
        <div className="row">
          
          {/* TABEL TRANSAKSI */}
          <div className="col-lg-7 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-header bg-white py-3 border-0">
                <h5 className="mb-0 fw-bold text-dark">Daftar Transaksi</h5>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive" style={{ maxHeight: '500px' }}>
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Produk & Waktu</th>
                        <th>Metode</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.length > 0 ? transactions.map((item, idx) => (
                        <tr key={idx}>
                          <td>
                            <div className="fw-bold text-primary">{item.product?.name}</div>
                            <div className="text-muted x-small" style={{ fontSize: '11px' }}>
                              {item.payment?.detail?.transaction_time || 'N/A'}
                            </div>
                          </td>
                          <td className="small font-monospace">{item.payment?.method}</td>
                          <td>
                            <span className={`badge ${
                              item.detail?.transaction_status === 'settlement' ? 'bg-success' : 
                              item.detail?.transaction_status === 'refunded' ? 'bg-warning text-dark' : 'bg-danger'
                            }`}>
                              {item.detail?.transaction_status}
                            </span>
                          </td>
                        </tr>
                      )) : (
                        <tr><td colSpan="3" className="text-center py-5 text-muted">Belum ada data transaksi masuk.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5 mb-4">
            <div className="card border-0 shadow-sm bg-dark text-light h-100">
              <div className="card-header bg-dark border-secondary d-flex justify-content-between align-items-center py-3">
                <h5 className="mb-0 fw-bold">Log Monitoring</h5>
                <button className="btn btn-info btn-sm" onClick={fetchLogs} disabled={loadingLogs}>
                  {loadingLogs ? '...' : 'Refresh'}
                </button>
              </div>
              <div className="card-body p-3 overflow-auto" style={{ maxHeight: '500px' }}>
                {logs.length > 0 ? logs.map((log, i) => (
                  <div key={i} className="mb-2 p-2 border-bottom border-secondary small font-monospace" style={{ fontSize: '12px' }}>
                    <span className="text-info font-weight-bold">[{i}]</span> {JSON.stringify(log)}
                  </div>
                )) : (
                  <div className="text-center text-muted mt-5 font-italic">No logs detected...</div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardPage;