import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [simulateError, setSimulateError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = simulateError
          ? 'https://jsonplaceholder.typicode.com/users-salah'
          : 'https://jsonplaceholder.typicode.com/users';

        const response = await axios.get(url, { timeout: 5000 });
        setUsers(response.data);
      } catch (err) {
        if (err.response) {
          setError(`Server merespons error: ${err.response.status} (Endpoint tidak ditemukan)`);
        } else if (err.request) {
          setError('Tidak ada respons dari server. Periksa koneksi internet Anda.');
        } else {
          setError('Terjadi kesalahan saat memproses permintaan.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [simulateError]);

  return (
    <div style={{ backgroundColor: '#FBE4D5', minHeight: '100vh', color: '#6E463B' }} className="py-5">
      <div className="container" style={{ maxWidth: '960px' }}>
        
        {/* Header Peach Sunset */}
        <div
          className="d-flex justify-content-between align-items-center pb-4 mb-4 flex-wrap gap-3"
          style={{ borderBottom: '2px solid #F4B89C' }}
        >
          <div>
            <h3 className="fw-bold mb-1" style={{ color: '#6E463B' }}>
              Direktori Pengguna
            </h3>
            <p className="mb-0 small" style={{ color: '#C96C55' }}>
              Demo Integrasi REST API • React, Bootstrap & Axios
            </p>
          </div>
          <button
            className="btn btn-sm px-3 py-2 fw-semibold shadow-sm"
            style={{
              backgroundColor: simulateError ? '#6E463B' : '#C96C55',
              color: '#FBE4D5',
              border: 'none',
            }}
            onClick={() => setSimulateError(!simulateError)}
          >
            {simulateError ? 'Pulihkan Koneksi API' : 'Uji Error Handling'}
          </button>
        </div>

        {/* Indikator Loading */}
        {loading && (
          <div className="text-center py-5" style={{ color: '#6E463B' }}>
            <div className="spinner-border spinner-border-sm me-2" role="status"></div>
            <span>Mengambil data dari server...</span>
          </div>
        )}

        {/* Tampilan Error Handling */}
        {error && (
          <div
            className="alert shadow-sm rounded-3"
            role="alert"
            style={{
              backgroundColor: '#C96C55',
              color: '#FBE4D5',
              border: '2px solid #6E463B',
            }}
          >
            <strong>Koneksi Terputus:</strong> {error}
          </div>
        )}

        {/* Daftar Card Peach Sunset */}
        {!loading && !error && (
          <div className="row g-3">
            {users.map((user) => (
              <div className="col-md-6" key={user.id}>
                <div
                  className="card shadow-sm h-100 rounded-3"
                  style={{
                    backgroundColor: '#FFF8F3',
                    border: '1px solid #F4B89C',
                    borderTop: '4px solid #E78D70',
                  }}
                >
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="card-title fw-bold mb-0" style={{ color: '#6E463B' }}>
                        {user.name}
                      </h5>
                      <span
                        className="badge fw-medium px-2 py-1"
                        style={{ backgroundColor: '#F4B89C', color: '#6E463B' }}
                      >
                        {user.address?.city}
                      </span>
                    </div>
                    <p className="small mb-2" style={{ color: '#C96C55' }}>
                      {user.email}
                    </p>
                    <div
                      className="pt-2 d-flex justify-content-between"
                      style={{
                        borderTop: '1px solid #FBE4D5',
                        fontSize: '0.8rem',
                        color: '#8C6257',
                      }}
                    >
                      <span>@{user.username}</span>
                      <span>{user.company?.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;