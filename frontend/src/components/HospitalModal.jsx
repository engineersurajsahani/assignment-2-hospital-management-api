import { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:4000';

export default function HospitalModal({ hospital, onClose, onSaved }) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [totalBeds, setTotalBeds] = useState(1);
  const [availableBeds, setAvailableBeds] = useState(0);

  useEffect(() => {
    if (hospital) {
      setName(hospital.name || '');
      setCity(hospital.city || '');
      setTotalBeds(hospital.totalBeds || 1);
      setAvailableBeds(hospital.availableBeds || 0);
    }
  }, [hospital]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, city, totalBeds, availableBeds };
    const method = hospital ? 'PUT' : 'POST';
    const url = hospital ? `${API_BASE}/hospitals/${hospital._id}` : `${API_BASE}/hospitals`;

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        onSaved();
      } else {
        alert('Failed to save hospital');
      }
    } catch {
      alert('Server error');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card">
        <div className="modal-header">
          <h3>{hospital ? 'Edit Hospital' : 'Add New Hospital'}</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="form-group">
            <label>Hospital Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. City General" />
          </div>
          <div className="form-group">
            <label>City</label>
            <input type="text" value={city} onChange={e => setCity(e.target.value)} required placeholder="e.g. New York" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Total Beds</label>
              <input type="number" value={totalBeds} onChange={e => setTotalBeds(Number(e.target.value))} required min="1" />
            </div>
            <div className="form-group">
              <label>Available Beds</label>
              <input type="number" value={availableBeds} onChange={e => setAvailableBeds(Number(e.target.value))} required min="0" />
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary">Save Hospital</button>
          </div>
        </form>
      </div>
    </div>
  );
}
