import { useState, useEffect } from 'react';
import HospitalModal from './HospitalModal';

const API_BASE = 'http://localhost:4000';

export default function Dashboard({ onLogout }) {
  const [hospitals, setHospitals] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHospital, setEditingHospital] = useState(null);

  useEffect(() => {
    fetchHospitals(filter);
  }, [filter]);

  const fetchHospitals = async (currentFilter) => {
    const endpoint = currentFilter === 'available' ? '/hospitals/available' : '/hospitals';
    try {
      const response = await fetch(`${API_BASE}${endpoint}`);
      const data = await response.json();
      setHospitals(data);
    } catch (err) {
      console.error('Failed to fetch hospitals', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this hospital?')) return;
    try {
      const response = await fetch(`${API_BASE}/hospitals/${id}`, { method: 'DELETE' });
      if (response.ok) fetchHospitals(filter);
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  const openAddModal = () => {
    setEditingHospital(null);
    setIsModalOpen(true);
  };

  const openEditModal = (hosp) => {
    setEditingHospital(hosp);
    setIsModalOpen(true);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
          HospitalManager
        </div>
        <div className="nav-actions">
          <button className="btn secondary" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <main className="dashboard-content">
        <header className="dashboard-header">
          <div className="header-info">
            <h1>Hospitals Directory</h1>
            <p>Manage and monitor hospital resources across the network.</p>
          </div>
          <button className="btn primary" onClick={openAddModal}>
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Add Hospital
          </button>
        </header>

        <div className="filters">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            All Hospitals
          </button>
          <button className={`filter-btn ${filter === 'available' ? 'active' : ''}`} onClick={() => setFilter('available')}>
            Available Beds
          </button>
        </div>

        <div className="hospitals-grid">
          {hospitals.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No hospitals found.</p>
          ) : (
            hospitals.map(hosp => (
              <div key={hosp._id} className="glass-card hospital-card">
                <div className="hosp-header">
                  <div>
                    <h3 className="hosp-title">{hosp.name}</h3>
                    <div className="hosp-city">
                      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                      {hosp.city}
                    </div>
                  </div>
                </div>
                <div className="hosp-stats">
                  <div className="stat">
                    <span className="stat-label">Total Beds</span>
                    <span className="stat-value">{hosp.totalBeds}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Available Beds</span>
                    <span className="stat-value available">{hosp.availableBeds}</span>
                  </div>
                </div>
                <div className="hosp-actions">
                  <button className="btn secondary" onClick={() => openEditModal(hosp)}>Edit</button>
                  <button className="btn danger" onClick={() => handleDelete(hosp._id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {isModalOpen && (
        <HospitalModal 
          hospital={editingHospital} 
          onClose={() => setIsModalOpen(false)} 
          onSaved={() => {
            setIsModalOpen(false);
            fetchHospitals(filter);
          }} 
        />
      )}
    </div>
  );
}
