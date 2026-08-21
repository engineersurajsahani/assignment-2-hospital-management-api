import { useState } from 'react';

const API_BASE = 'http://localhost:4000';

export default function Auth({ onLogin }) {
  const [tab, setTab] = useState('login');
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (response.ok) {
        onLogin();
      } else {
        const err = await response.text();
        setError(err || 'Login failed');
      }
    } catch {
      setError('Server connection failed');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      if (response.status === 201) {
        setSuccess('Registration successful! You can now login.');
        setTimeout(() => setTab('login'), 2000);
      } else {
        const err = await response.text();
        setError(err || 'Registration failed');
      }
    } catch {
      setError('Server connection failed');
    }
  };

  return (
    <div className="auth-view">
      <div className="glass-card auth-card">
        <div className="logo">
          <svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
          <h2>HospitalManager</h2>
        </div>
        
        <div className="tabs">
          <button 
            className={`tab-btn ${tab === 'login' ? 'active' : ''}`} 
            onClick={() => { setTab('login'); setError(''); setSuccess(''); }}
          >
            Login
          </button>
          <button 
            className={`tab-btn ${tab === 'register' ? 'active' : ''}`} 
            onClick={() => { setTab('register'); setError(''); setSuccess(''); }}
          >
            Register
          </button>
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="form-group">
              <label>Username</label>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} required placeholder="Enter username" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Enter password" />
            </div>
            <button type="submit" className="btn primary">Login</button>
            <div className="error-message">{error}</div>
          </form>
        ) : (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="form-group">
              <label>Username</label>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} required placeholder="Choose a username" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Enter email address" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Create a password" />
            </div>
            <button type="submit" className="btn primary">Register</button>
            <div className="error-message">{error}</div>
            <div className="success-message">{success}</div>
          </form>
        )}
      </div>
    </div>
  );
}
