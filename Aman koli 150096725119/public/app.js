const app = {
    user: null,
    hospitals: [],

    init() {
        this.checkAuth();
        this.fetchHospitals();
    },

    // UI Helpers
    showModal(id) {
        document.getElementById(id).classList.add('show');
    },

    hideModal(id) {
        document.getElementById(id).classList.remove('show');
        // Clear forms on close
        if (id === 'login-modal') document.getElementById('login-form').reset();
        if (id === 'register-modal') document.getElementById('register-form').reset();
        if (id === 'hospital-modal') document.getElementById('hospital-form').reset();
    },

    updateUI() {
        const authLinks = document.getElementById('auth-links');
        const unauthLinks = document.getElementById('unauth-links');
        const greeting = document.getElementById('user-greeting');
        
        if (this.user) {
            authLinks.classList.remove('hidden');
            unauthLinks.classList.add('hidden');
            greeting.textContent = `Hello, ${this.user.username}`;
        } else {
            authLinks.classList.add('hidden');
            unauthLinks.classList.remove('hidden');
        }
        
        this.renderHospitals();
    },

    // Auth
    checkAuth() {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            this.user = JSON.parse(storedUser);
        }
        this.updateUI();
    },

    async login(e) {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const errorEl = document.getElementById('login-error');
        
        try {
            const res = await fetch('/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            
            if (!res.ok) throw new Error(data.message || 'Login failed');
            
            this.user = data.user;
            localStorage.setItem('user', JSON.stringify(data.user));
            this.hideModal('login-modal');
            this.updateUI();
        } catch (err) {
            errorEl.textContent = err.message;
        }
    },

    async register(e) {
        e.preventDefault();
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const errorEl = document.getElementById('reg-error');

        try {
            const res = await fetch('/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.message || 'Registration failed');

            // Auto close register and show login
            this.hideModal('register-modal');
            this.showModal('login-modal');
        } catch (err) {
            errorEl.textContent = err.message;
        }
    },

    async logout() {
        try {
            await fetch('/logout', { method: 'POST' });
            this.user = null;
            localStorage.removeItem('user');
            this.updateUI();
        } catch (err) {
            console.error('Logout failed', err);
        }
    },

    // Hospitals
    async fetchHospitals() {
        try {
            const res = await fetch('/hospitals');
            if (res.ok) {
                this.hospitals = await res.json();
                this.renderHospitals();
            }
        } catch (err) {
            console.error('Failed to fetch hospitals', err);
        }
    },

    renderHospitals() {
        const grid = document.getElementById('hospital-grid');
        grid.innerHTML = '';

        if (this.hospitals.length === 0) {
            grid.innerHTML = `<p style="color: var(--text-secondary); grid-column: 1/-1; text-align: center;">No hospitals found.</p>`;
            return;
        }

        this.hospitals.forEach(hosp => {
            const card = document.createElement('div');
            card.className = 'card';
            
            // Only show actions if logged in
            const actionsHTML = this.user ? `
                <div class="card-actions">
                    <button class="btn btn-ghost btn-sm" onclick="app.editHospital('${hosp._id}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="app.deleteHospital('${hosp._id}')">Delete</button>
                </div>
            ` : '';

            card.innerHTML = `
                <div class="card-header">
                    <div>
                        <h3 class="card-title">${hosp.name}</h3>
                        <div class="card-subtitle">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            ${hosp.city}
                        </div>
                    </div>
                </div>
                <div class="card-stats">
                    <div class="stat-box">
                        <div class="stat-label">Total Beds</div>
                        <div class="stat-value">${hosp.totalBeds}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Available</div>
                        <div class="stat-value success">${hosp.availableBeds}</div>
                    </div>
                </div>
                ${actionsHTML}
            `;
            grid.appendChild(card);
        });
    },

    async saveHospital(e) {
        e.preventDefault();
        const id = document.getElementById('hosp-id').value;
        const name = document.getElementById('hosp-name').value;
        const city = document.getElementById('hosp-city').value;
        const totalBeds = document.getElementById('hosp-total-beds').value;
        const availableBeds = document.getElementById('hosp-available-beds').value;
        const errorEl = document.getElementById('hosp-error');

        const payload = { name, city, totalBeds: Number(totalBeds), availableBeds: Number(availableBeds) };
        const method = id ? 'PUT' : 'POST';
        const url = id ? `/hospitals/${id}` : '/hospitals';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.message || 'Operation failed');

            this.hideModal('hospital-modal');
            this.fetchHospitals();
        } catch (err) {
            errorEl.textContent = err.message;
        }
    },

    editHospital(id) {
        const hosp = this.hospitals.find(h => h._id === id);
        if (!hosp) return;

        document.getElementById('hospital-modal-title').textContent = 'Edit Hospital';
        document.getElementById('hosp-id').value = hosp._id;
        document.getElementById('hosp-name').value = hosp.name;
        document.getElementById('hosp-city').value = hosp.city;
        document.getElementById('hosp-total-beds').value = hosp.totalBeds;
        document.getElementById('hosp-available-beds').value = hosp.availableBeds;
        
        this.showModal('hospital-modal');
    },

    async deleteHospital(id) {
        if (!confirm('Are you sure you want to delete this hospital?')) return;
        
        try {
            const res = await fetch(`/hospitals/${id}`, { method: 'DELETE' });
            if (res.ok) {
                this.fetchHospitals();
            }
        } catch (err) {
            console.error('Failed to delete', err);
        }
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app.init();
    
    // Reset modal title when opening add modal
    document.getElementById('add-hospital-btn').addEventListener('click', () => {
        document.getElementById('hospital-modal-title').textContent = 'Add Hospital';
        document.getElementById('hosp-id').value = '';
        document.getElementById('hospital-form').reset();
    });
});
